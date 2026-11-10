import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { PosScreen } from '../screens/PosScreen';
import { CartScreen } from '../screens/CartScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { AddEditProductScreen } from '../screens/AddEditProductScreen';
import { ReceiptScreen } from '../screens/ReceiptScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { useCart } from '../context/CartContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = () => {
  const { getTotalCount } = useCart();
  const cartBadgeCount = getTotalCount();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#059669',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F3F4F6',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;
          if (route.name === 'Kasir') {
            iconName = focused ? 'storefront' : 'storefront-outline';
          } else if (route.name === 'Keranjang') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Produk') {
            iconName = focused ? 'cube' : 'cube-outline';
          } else if (route.name === 'Riwayat') {
            iconName = focused ? 'receipt' : 'receipt-outline';
          }
          return <Ionicons name={iconName} size={size || 22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Kasir" component={PosScreen} />
      <Tab.Screen
        name="Keranjang"
        component={CartScreen}
        options={{
          tabBarBadge: cartBadgeCount > 0 ? cartBadgeCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: '800',
          },
        }}
      />
      <Tab.Screen name="Produk" component={ProductsScreen} />
      <Tab.Screen name="Riwayat" component={HistoryScreen} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
          name="Receipt"
          component={ReceiptScreen}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen
          name="AddEditProduct"
          component={AddEditProductScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

