import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../context/ProductContext';
import { ProductVisual } from '../components/ProductVisual';
import { Header } from '../components/Header';
import { formatRupiah } from '../utils/formatters';
import { FILTER_CATEGORIES } from '../utils/constants';
import { calculateROP, getRestockStatus } from '../utils/inventoryMath';
import { showAlert, showConfirm } from '../utils/dialog';

const PRODUCT_FILTERS = ['Semua', 'Perlu Restok', ...FILTER_CATEGORIES.slice(1)];

export const ProductsScreen = ({ navigation }) => {
  const { products, deleteProduct, resetToDefault } = useProducts();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const lowStockCount = useMemo(
    () => products.filter((p) => p.stock <= calculateROP(p)).length,
    [products]
  );

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    return products.filter((p) => {
      const matchCat =
        selectedCategory === 'Semua'
          ? true
          : selectedCategory === 'Perlu Restok'
            ? p.stock <= calculateROP(p)
            : p.category === selectedCategory;
      const matchSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.unit || '').toLowerCase().includes(query);
      return matchCat && matchSearch;
    });
  }, [products, search, selectedCategory]);

  const handleDelete = (product) => {
    showConfirm(
      'Hapus Barang',
      `Apakah Anda yakin ingin menghapus "${product.name}"?`,
      async () => {
        const res = await deleteProduct(product.id);
        if (!res.ok) {
          showAlert('Gagal Menghapus', res.error);
        }
      },
      { confirmText: 'Hapus', destructive: true }
    );
  };

  const handleResetData = () => {
    showConfirm(
      'Reset Data Barang',
      'Kembalikan daftar barang ke data awal AQUA RASYA?',
      async () => {
        const res = await resetToDefault();
        if (res.ok) {
          showAlert('Berhasil', 'Daftar barang telah dikembalikan ke data awal.');
        } else {
          showAlert('Gagal Reset', res.error);
        }
      },
      { confirmText: 'Ya, Reset' }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Manajemen Barang & Stok"
        subtitle={`${products.length} barang • ${lowStockCount} perlu restok`}
        rightElement={
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.stockInButton}
              onPress={() => navigation.navigate('StockIn')}
              activeOpacity={0.75}
            >
              <Ionicons name="archive-outline" size={16} color="#059669" />
              <Text style={styles.stockInButtonText}>Masuk</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={handleResetData}
              activeOpacity={0.7}
              accessibilityLabel="Reset data barang"
            >
              <Ionicons name="refresh-outline" size={18} color="#4B5563" />
            </TouchableOpacity>
          </View>
        }
      />

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari barang, kategori, atau satuan..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Category & Restock Filter Pills */}
      <View style={styles.categoryContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {PRODUCT_FILTERS.map((cat) => {
            const active = selectedCategory === cat;
            const isRestockFilter = cat === 'Perlu Restok';
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryPill,
                  isRestockFilter && !active && styles.restockPillIdle,
                  active && styles.categoryPillActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    isRestockFilter && !active && { color: '#92400E' },
                    active && styles.categoryPillTextActive,
                  ]}
                >
                  {isRestockFilter ? `${cat} (${lowStockCount})` : cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Product List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const rop = calculateROP(item);
          const status = getRestockStatus(item);
          const needsRestock = status !== 'Aman';
          return (
            <View style={styles.card}>
              <View style={styles.imageBox}>
                <ProductVisual product={item} compact />
              </View>

              <View style={styles.infoCol}>
                <Text style={styles.productName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.categoryBadge}>
                  {item.category} • {item.unit}
                  {item.sizeDetail ? ` (${item.sizeDetail})` : ''}
                </Text>
                <View style={styles.priceStockRow}>
                  <Text style={styles.price}>{formatRupiah(item.price)}</Text>
                  <Text
                    style={[
                      styles.stock,
                      needsRestock && styles.stockLow,
                    ]}
                  >
                    Stok: {item.stock} / ROP: {rop}
                  </Text>
                </View>
              </View>

              <View style={styles.actionCol}>
                <TouchableOpacity
                  style={styles.stockQuickButton}
                  onPress={() =>
                    navigation.navigate('StockIn', { productId: item.id })
                  }
                  accessibilityLabel={`Barang masuk ${item.name}`}
                >
                  <Ionicons name="add-outline" size={18} color="#2563EB" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    navigation.navigate('AddEditProduct', { product: item })
                  }
                  accessibilityLabel={`Edit ${item.name}`}
                >
                  <Ionicons name="create-outline" size={18} color="#059669" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(item)}
                  accessibilityLabel={`Hapus ${item.name}`}
                >
                  <Ionicons name="trash-outline" size={18} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={44} color="#D1D5DB" />
            <Text style={styles.emptyText}>Tidak ada barang ditemukan</Text>
          </View>
        }
      />

      {/* FAB: Add Product */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddEditProduct')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={24} color="#FFFFFF" />
        <Text style={styles.fabText}>Tambah Barang</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stockInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 10,
    height: 36,
    borderRadius: 8,
    gap: 4,
  },
  stockInButtonText: {
    color: '#059669',
    fontSize: 12,
    fontWeight: '700',
  },
  resetButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 40,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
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
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
  },
  restockPillIdle: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  categoryPillActive: {
    backgroundColor: '#059669',
  },
  categoryPillText: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '600',
  },
  categoryPillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 92,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  imageBox: {
    width: 54,
    height: 54,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },
  infoCol: {
    flex: 1,
    marginLeft: 12,
    paddingRight: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  categoryBadge: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  priceStockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  price: {
    fontSize: 13,
    fontWeight: '800',
    color: '#059669',
  },
  stock: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '600',
  },
  stockLow: {
    color: '#DC2626',
    fontWeight: '800',
  },
  actionCol: {
    flexDirection: 'row',
    gap: 5,
  },
  stockQuickButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
    marginTop: 10,
  },
  fab: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 30,
    gap: 6,
    ...Platform.select({
      web: {
        boxShadow: '0 3px 10px rgba(5, 150, 105, 0.35)',
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  fabText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
});
