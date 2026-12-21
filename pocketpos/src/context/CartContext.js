import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from 'react';
import { useProducts } from './ProductContext';
import { TAX_RATE } from '../utils/constants';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { products } = useProducts();

  // Store only { productId, quantity } so cart always stays synced with live ProductContext
  const [cartEntries, setCartEntries] = useState([]);
  const [isTaxEnabled, setIsTaxEnabled] = useState(false);

  // Clean up entries whose products were deleted
  useEffect(() => {
    if (products.length === 0) return;
    const validIds = new Set(products.map((p) => p.id));
    setCartEntries((prev) => {
      const filtered = prev.filter((entry) => validIds.has(entry.productId));
      return filtered.length === prev.length ? prev : filtered;
    });
  }, [products]);

  const cartItems = useMemo(() => {
    const productMap = new Map(products.map((p) => [p.id, p]));
    return cartEntries
      .map((entry) => {
        const product = productMap.get(entry.productId);
        if (!product) return null;
        return {
          product,
          quantity: entry.quantity,
          subtotal: entry.quantity * product.price,
        };
      })
      .filter(Boolean);
  }, [cartEntries, products]);

  const addToCart = useCallback(
    (product) => {
      const liveProduct = products.find((p) => p.id === product.id) || product;
      if (!liveProduct || liveProduct.stock <= 0) {
        return { success: false, message: 'Stok barang sudah habis!' };
      }

      const existing = cartEntries.find((entry) => entry.productId === liveProduct.id);
      if (existing && existing.quantity >= liveProduct.stock) {
        return {
          success: false,
          message: `Jumlah "${liveProduct.name}" sudah mencapai batas stok (${liveProduct.stock}).`,
        };
      }

      setCartEntries((prev) => {
        const found = prev.find((entry) => entry.productId === liveProduct.id);
        if (found) {
          if (found.quantity >= liveProduct.stock) {
            return prev;
          }
          return prev.map((entry) =>
            entry.productId === liveProduct.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [...prev, { productId: liveProduct.id, quantity: 1 }];
      });

      return { success: true };
    },
    [products, cartEntries]
  );

  const removeFromCart = useCallback((productId) => {
    setCartEntries((prev) => prev.filter((entry) => entry.productId !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId, newQuantity) => {
      if (newQuantity <= 0) {
        removeFromCart(productId);
        return { success: true };
      }

      const liveProduct = products.find((p) => p.id === productId);
      if (!liveProduct) {
        removeFromCart(productId);
        return { success: false, message: 'Barang sudah tidak tersedia.' };
      }

      if (newQuantity > liveProduct.stock) {
        return {
          success: false,
          message: `Stok "${liveProduct.name}" hanya tersedia ${liveProduct.stock}.`,
        };
      }

      setCartEntries((prev) =>
        prev.map((entry) =>
          entry.productId === productId ? { ...entry, quantity: newQuantity } : entry
        )
      );
      return { success: true };
    },
    [products, removeFromCart]
  );

  const validateCartForCheckout = useCallback(() => {
    if (cartItems.length === 0) {
      return { ok: false, message: 'Silakan pilih barang terlebih dahulu.' };
    }
    for (const item of cartItems) {
      if (item.product.stock <= 0) {
        return {
          ok: false,
          message: `Stok "${item.product.name}" sudah habis. Hapus dari keranjang terlebih dahulu.`,
        };
      }
      if (item.quantity > item.product.stock) {
        return {
          ok: false,
          message: `Jumlah "${item.product.name}" (${item.quantity}) melebihi stok tersedia (${item.product.stock}).`,
        };
      }
    }
    return { ok: true };
  }, [cartItems]);

  const clearCart = useCallback(() => {
    setCartEntries([]);
  }, []);

  const getSubtotal = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  }, [cartItems]);

  const getTaxAmount = useCallback(() => {
    if (!isTaxEnabled) return 0;
    return Math.round(getSubtotal() * TAX_RATE);
  }, [isTaxEnabled, getSubtotal]);

  const getTotalPrice = useCallback(() => {
    return getSubtotal() + getTaxAmount();
  }, [getSubtotal, getTaxAmount]);

  const getTotalCount = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isTaxEnabled,
        taxRate: TAX_RATE,
        setIsTaxEnabled,
        addToCart,
        removeFromCart,
        updateQuantity,
        validateCartForCheckout,
        clearCart,
        getSubtotal,
        getTaxAmount,
        getTotalPrice,
        getTotalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
