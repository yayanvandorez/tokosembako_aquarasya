import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import {
  loadStoredProducts,
  saveStoredProducts,
  loadStoredStockInLogs,
  saveStoredStockInLogs,
  INITIAL_PRODUCTS,
} from '../utils/storage';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [stockInLogs, setStockInLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const productsRef = useRef([]);
  const stockInRef = useRef([]);

  useEffect(() => {
    productsRef.current = products;
  }, [products]);

  useEffect(() => {
    stockInRef.current = stockInLogs;
  }, [stockInLogs]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      const [prodData, logsData] = await Promise.all([
        loadStoredProducts(),
        loadStoredStockInLogs(),
      ]);
      if (active) {
        productsRef.current = prodData;
        stockInRef.current = logsData;
        setProducts(prodData);
        setStockInLogs(logsData);
        setLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, []);

  const commitProducts = useCallback(async (updated) => {
    productsRef.current = updated;
    setProducts(updated);
    return saveStoredProducts(updated);
  }, []);

  const commitStockInLogs = useCallback(async (updated) => {
    stockInRef.current = updated;
    setStockInLogs(updated);
    return saveStoredStockInLogs(updated);
  }, []);

  const addProduct = useCallback(
    async (newProduct) => {
      const item = {
        ...newProduct,
        id: `prod_${Date.now()}_${Math.floor(100 + Math.random() * 900)}`,
        name: String(newProduct.name || '').trim(),
        stock: Math.max(0, Math.floor(Number(newProduct.stock) || 0)),
        price: Math.max(0, Math.round(Number(newProduct.price) || 0)),
        unit: String(newProduct.unit || 'Pcs').trim() || 'Pcs',
        sizeDetail: String(newProduct.sizeDetail || '').trim(),
        avgDailyDemand: Math.max(0, Number(newProduct.avgDailyDemand) || 0),
        leadTimeDays: Math.max(0, Number(newProduct.leadTimeDays) || 0),
        safetyStock: Math.max(0, Math.floor(Number(newProduct.safetyStock) || 0)),
        imageUrl: typeof newProduct.imageUrl === 'string' ? newProduct.imageUrl.trim() : '',
      };
      const updated = [item, ...productsRef.current];
      const result = await commitProducts(updated);
      return { ...result, item };
    },
    [commitProducts]
  );

  const updateProduct = useCallback(
    async (id, updatedFields) => {
      const updated = productsRef.current.map((item) => {
        if (item.id === id) {
          const nextPrice =
            updatedFields.price !== undefined ? Number(updatedFields.price) : item.price;
          const nextStock =
            updatedFields.stock !== undefined ? Number(updatedFields.stock) : item.stock;
          const nextDemand =
            updatedFields.avgDailyDemand !== undefined
              ? Number(updatedFields.avgDailyDemand)
              : item.avgDailyDemand;
          const nextLead =
            updatedFields.leadTimeDays !== undefined
              ? Number(updatedFields.leadTimeDays)
              : item.leadTimeDays;
          const nextSafety =
            updatedFields.safetyStock !== undefined
              ? Number(updatedFields.safetyStock)
              : item.safetyStock;

          return {
            ...item,
            ...updatedFields,
            name:
              updatedFields.name !== undefined
                ? String(updatedFields.name).trim()
                : item.name,
            price: Math.max(0, Math.round(nextPrice || 0)),
            stock: Math.max(0, Math.floor(nextStock || 0)),
            unit:
              updatedFields.unit !== undefined
                ? String(updatedFields.unit).trim() || 'Pcs'
                : item.unit,
            sizeDetail:
              updatedFields.sizeDetail !== undefined
                ? String(updatedFields.sizeDetail).trim()
                : item.sizeDetail,
            avgDailyDemand: Math.max(0, nextDemand || 0),
            leadTimeDays: Math.max(0, nextLead || 0),
            safetyStock: Math.max(0, Math.floor(nextSafety || 0)),
            imageUrl:
              updatedFields.imageUrl !== undefined
                ? String(updatedFields.imageUrl).trim()
                : item.imageUrl,
          };
        }
        return item;
      });
      return commitProducts(updated);
    },
    [commitProducts]
  );

  const deleteProduct = useCallback(
    async (id) => {
      const updated = productsRef.current.filter((item) => item.id !== id);
      return commitProducts(updated);
    },
    [commitProducts]
  );

  const reduceStockForOrder = useCallback(
    async (cartItems) => {
      const updated = productsRef.current.map((prod) => {
        const foundInCart = cartItems.find((c) => c.product.id === prod.id);
        if (foundInCart) {
          const remainingStock = Math.max(0, prod.stock - foundInCart.quantity);
          return { ...prod, stock: remainingStock };
        }
        return prod;
      });
      return commitProducts(updated);
    },
    [commitProducts]
  );

  /**
   * Dedicated Stock-In (Barang Masuk) operation:
   * Increments product stock and appends a timestamped log record.
   */
  const recordStockIn = useCallback(
    async ({ productId, quantity, supplier = '', note = '', recordedBy = 'Admin' }) => {
      const qty = Math.floor(Number(quantity) || 0);
      if (qty <= 0) {
        return { ok: false, error: 'Jumlah barang masuk harus lebih dari 0.' };
      }

      const target = productsRef.current.find((p) => p.id === productId);
      if (!target) {
        return { ok: false, error: 'Barang tidak ditemukan.' };
      }

      const previousStock = target.stock;
      const newStock = previousStock + qty;

      const updatedProducts = productsRef.current.map((p) =>
        p.id === productId ? { ...p, stock: newStock } : p
      );
      const prodResult = await commitProducts(updatedProducts);
      if (!prodResult.ok) {
        return prodResult;
      }

      const logEntry = {
        id: `IN-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: new Date().toISOString(),
        productId: target.id,
        productName: target.name,
        unit: target.unit || 'Pcs',
        quantity: qty,
        previousStock,
        newStock,
        supplier: String(supplier || '').trim() || '-',
        note: String(note || '').trim(),
        recordedBy,
      };

      const updatedLogs = [logEntry, ...stockInRef.current];
      const logResult = await commitStockInLogs(updatedLogs);
      if (!logResult.ok) {
        return logResult;
      }

      return { ok: true, entry: logEntry };
    },
    [commitProducts, commitStockInLogs]
  );

  const resetToDefault = useCallback(async () => {
    return commitProducts(INITIAL_PRODUCTS);
  }, [commitProducts]);

  return (
    <ProductContext.Provider
      value={{
        products,
        stockInLogs,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        reduceStockForOrder,
        recordStockIn,
        resetToDefault,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
