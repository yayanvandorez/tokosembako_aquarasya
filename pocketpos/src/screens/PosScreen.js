import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ProductCard } from '../components/ProductCard';
import { formatRupiah } from '../utils/formatters';
import { FILTER_CATEGORIES, STORE_INFO } from '../utils/constants';
import { showAlert, showConfirm } from '../utils/dialog';

export const PosScreen = ({ navigation }) => {
  const { products, loading } = useProducts();
  const { cartItems, addToCart, getTotalPrice, getTotalCount, isTaxEnabled } =
    useCart();
  const { user, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return products.filter((item) => {
      const matchCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const handleProductPress = (product) => {
    const res = addToCart(product);
    if (!res.success) {
      showAlert('Perhatian', res.message);
    }
  };

  const totalCount = getTotalCount();
  const totalPrice = getTotalPrice();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerTextCol}>
          <Text style={styles.storeName} numberOfLines={1}>
            {STORE_INFO.name}
          </Text>
          <Text style={styles.cashierName} numberOfLines={1}>
            {user?.name || STORE_INFO.cashier} ({user?.roleLabel || 'Kasir'})
          </Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.cartHeaderButton}
            onPress={() => navigation.navigate('Keranjang')}
            activeOpacity={0.7}
          >
            <Ionicons name="cart-outline" size={22} color="#1F2937" />
            {totalCount > 0 ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{totalCount}</Text>
              </View>
            ) : null}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() =>
              showConfirm(
                'Keluar Akun',
                `Keluar dari sesi ${user?.roleLabel || 'pengguna'}?`,
                logout,
                { confirmText: 'Keluar', destructive: true }
              )
            }
            activeOpacity={0.7}
            accessibilityLabel="Keluar akun"
          >
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Input */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari aqua, le minerale, beras, minyak..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Category Pills */}
      <View style={styles.categoryContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {FILTER_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryPill,
                  isSelected && styles.categoryPillActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    isSelected && styles.categoryPillTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Product Grid */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#059669" />
          <Text style={styles.loadingText}>Memuat katalog barang...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.rowWrapper}
          contentContainerStyle={[
            styles.gridContainer,
            totalCount > 0 && styles.gridContainerWithBar,
          ]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const inCart = cartItems.find((c) => c.product.id === item.id);
            return (
              <View style={styles.gridItem}>
                <ProductCard
                  product={item}
                  quantityInCart={inCart ? inCart.quantity : 0}
                  onPress={() => handleProductPress(item)}
                />
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="basket-outline" size={48} color="#D1D5DB" />
              <Text style={styles.emptyText}>Tidak ada barang ditemukan</Text>
            </View>
          }
        />
      )}

      {/* Bottom Floating Cart Bar */}
      {totalCount > 0 ? (
        <View style={styles.floatingBar}>
          <View style={styles.floatingInfo}>
            <Text style={styles.floatingItemCount}>
              {totalCount} Barang Terpilih{isTaxEnabled ? ' • incl. PPN 10%' : ''}
            </Text>
            <Text style={styles.floatingTotalPrice}>
              {formatRupiah(totalPrice)}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.floatingButton}
            onPress={() => navigation.navigate('Keranjang')}
            activeOpacity={0.8}
          >
            <Text style={styles.floatingButtonText}>Lihat Keranjang</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerTextCol: {
    flex: 1,
    paddingRight: 12,
  },
  storeName: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111827',
  },
  cashierName: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '600',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartHeaderButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#EF4444',
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#111827',
  },
  categoryContainer: {
    backgroundColor: '#FFFFFF',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoryScroll: {
    paddingHorizontal: 16,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  categoryPillActive: {
    backgroundColor: '#059669',
  },
  categoryPillText: {
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '600',
  },
  categoryPillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#6B7280',
  },
  gridContainer: {
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 24,
  },
  gridContainerWithBar: {
    paddingBottom: 92,
  },
  rowWrapper: {
    justifyContent: 'flex-start',
  },
  gridItem: {
    width: '50%',
    padding: 5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    color: '#9CA3AF',
    marginTop: 12,
    fontWeight: '600',
  },
  floatingBar: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    right: 16,
    backgroundColor: '#111827',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Platform.select({
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.22)',
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  floatingInfo: {
    flex: 1,
    paddingRight: 10,
  },
  floatingItemCount: {
    fontSize: 11,
    color: '#D1D5DB',
    fontWeight: '600',
  },
  floatingTotalPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#10B981',
    marginTop: 1,
  },
  floatingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#059669',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    gap: 6,
  },
  floatingButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
