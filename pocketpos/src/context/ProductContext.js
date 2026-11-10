import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadStoredProducts, saveStoredProducts, INITIAL_PRODUCTS } from '../utils/storage';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const data = await loadStoredProducts();
      setProducts(data);
      setLoading(false);
    };
    init();
  }, []);

  const addProduct = async (newProduct) => {
    const item = {
      ...newProduct,
      id: 'prod_' + Date.now(),
      stock: Number(newProduct.stock) || 0,
      price: Number(newProduct.price) || 0,
    };
    const updated = [item, ...products];
    setProducts(updated);
    await saveStoredProducts(updated);
    return item;
  };

  const updateProduct = async (id, updatedFields) => {
    const updated = products.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          ...updatedFields,
          price: Number(updatedFields.price !== undefined ? updatedFields.price : item.price),
          stock: Number(updatedFields.stock !== undefined ? updatedFields.stock : item.stock),
        };
      }
      return item;
    });
    setProducts(updated);
    await saveStoredProducts(updated);
  };

  const deleteProduct = async (id) => {
    const updated = products.filter((item) => item.id !== id);
    setProducts(updated);
    await saveStoredProducts(updated);
  };

  const reduceStockForOrder = async (cartItems) => {
    const updated = products.map((prod) => {
      const foundInCart = cartItems.find((c) => c.product.id === prod.id);
      if (foundInCart) {
        const remainingStock = Math.max(0, prod.stock - foundInCart.quantity);
        return { ...prod, stock: remainingStock };
      }
      return prod;
    });
    setProducts(updated);
    await saveStoredProducts(updated);
  };

  const resetToDefault = async () => {
    setProducts(INITIAL_PRODUCTS);
    await saveStoredProducts(INITIAL_PRODUCTS);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        reduceStockForOrder,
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

