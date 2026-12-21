import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { LoginScreen } from '../screens/LoginScreen';
import { PosScreen } from '../screens/PosScreen';
import { CartScreen } from '../screens/CartScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { RestockScreen } from '../screens/RestockScreen';
import { AddEditProductScreen } from '../screens/AddEditProductScreen';
import { StockInScreen } from '../screens/StockInScreen';
import { ReceiptScreen } from '../screens/ReceiptScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { calculateROP } from '../utils/inventoryMath';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = () => {
  const { getTotalCount } = useCart();
  const { isAdmin } = useAuth();
  const { products } = useProducts();
  const insets = useSafeAreaInsets();

  const cartBadgeCount = getTotalCount();
  const restockAlertCount = products.filter((p) => p.stock <= calculateROP(p)).length;
  const bottomPadding = Math.max(insets.bottom, 8);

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
          height: 56 + bottomPadding,
          paddingBottom: bottomPadding,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = 'ellipse-outline';
          if (route.name === 'Kasir') {
            iconName = focused ? 'storefront' : 'storefront-outline';
          } else if (route.name === 'Keranjang') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Produk') {
            iconName = focused ? 'cube' : 'cube-outline';
          } else if (route.name === 'Restok') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Riwayat') {
            iconName = focused ? 'receipt' : 'receipt-outline';
          }
          return <Ionicons name={iconName} size={size || 21} color={color} />;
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
      {isAdmin ? (
        <>
          <Tab.Screen name="Produk" component={ProductsScreen} />
          <Tab.Screen
            name="Restok"
            component={RestockScreen}
            options={{
              tabBarBadge: restockAlertCount > 0 ? restockAlertCount : undefined,
              tabBarBadgeStyle: {
                backgroundColor: '#D97706',
                color: '#FFFFFF',
                fontSize: 10,
                fontWeight: '800',
              },
            }}
          />
        </>
      ) : null}
      <Tab.Screen name="Riwayat" component={HistoryScreen} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const { isAuthenticated, isAdmin, authLoading } = useAuth();

  if (authLoading) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#059669" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen
              name="Receipt"
              component={ReceiptScreen}
              options={{ presentation: 'modal' }}
            />
            {isAdmin ? (
              <>
                <Stack.Screen name="AddEditProduct" component={AddEditProductScreen} />
                <Stack.Screen name="StockIn" component={StockInScreen} />
              </>
            ) : null}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFDF5',
  },
});
