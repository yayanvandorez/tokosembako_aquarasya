import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isTaxEnabled, setIsTaxEnabled] = useState(false);
  const taxRate = 0.1; // 10% PPN

  const addToCart = (product) => {
    if (product.stock <= 0) return { success: false, message: 'Stok produk habis!' };

    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          return prev; // Reached stock limit
        }
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * product.price }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: 1,
          subtotal: product.price,
        },
      ];
    });

    return { success: true };
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId, newQuantity, currentStock) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    if (currentStock !== undefined && newQuantity > currentStock) {
      return; // Can't exceed available stock
    }

    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: newQuantity,
              subtotal: newQuantity * item.product.price,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
  };

  const getTaxAmount = () => {
    if (!isTaxEnabled) return 0;
    return Math.round(getSubtotal() * taxRate);
  };

  const getTotalPrice = () => {
    return getSubtotal() + getTaxAmount();
  };

  const getTotalCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isTaxEnabled,
        taxRate,
        setIsTaxEnabled,
        addToCart,
        removeFromCart,
        updateQuantity,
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

