import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProductProvider } from './src/context/ProductContext';
import { CartProvider } from './src/context/CartContext';
import { TransactionProvider } from './src/context/TransactionContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <ProductProvider>
        <CartProvider>
          <TransactionProvider>
            <StatusBar style="dark" />
            <AppNavigator />
          </TransactionProvider>
        </CartProvider>
      </ProductProvider>
    </SafeAreaProvider>
  );
}
