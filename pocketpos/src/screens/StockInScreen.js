import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { calculateROP } from '../utils/inventoryMath';
import { formatDateTime } from '../utils/formatters';
import { showAlert } from '../utils/dialog';

export const StockInScreen = ({ route, navigation }) => {
  const { products, stockInLogs, recordStockIn } = useProducts();
  const { user } = useAuth();
  const preselectedId = route.params?.productId;

  const [selectedId, setSelectedId] = useState(
    preselectedId || (products[0]?.id ?? '')
  );
  const [searchProduct, setSearchProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [supplier, setSupplier] = useState('');
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedId) || products[0] || null,
    [products, selectedId]
  );

  const selectableProducts = useMemo(() => {
    const q = searchProduct.toLowerCase().trim();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, searchProduct]);

  const selectedRop = selectedProduct ? calculateROP(selectedProduct) : 0;

  const handleSubmit = async () => {
    if (isSaving) return;
    if (!selectedProduct) {
      showAlert('Validasi Gagal', 'Pilih barang terlebih dahulu.');
      return;
    }
    const qtyNum = Number(quantity);
    if (!quantity || isNaN(qtyNum) || qtyNum <= 0) {
      showAlert(
        'Validasi Gagal',
        'Jumlah barang masuk harus berupa angka lebih dari 0.'
      );
      return;
    }

    setIsSaving(true);
    try {
      const res = await recordStockIn({
        productId: selectedProduct.id,
        quantity: qtyNum,
        supplier,
        note,
        recordedBy: user?.name || 'Admin',
      });
      if (!res.ok) {
        showAlert('Gagal Mencatat', res.error);
        return;
      }
      setQuantity('');
      setSupplier('');
      setNote('');
      showAlert(
        'Barang Masuk Tercatat',
        `Stok "${selectedProduct.name}" bertambah +${qtyNum} ${selectedProduct.unit} (menjadi ${res.entry.newStock} ${selectedProduct.unit}).`
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Input Barang Masuk</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Form Card */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Catat Stok Masuk dari Pemasok</Text>

            {/* Quick search */}
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={16} color="#9CA3AF" />
              <TextInput
                style={styles.searchInput}
                placeholder="Filter daftar barang..."
                placeholderTextColor="#9CA3AF"
                value={searchProduct}
                onChangeText={setSearchProduct}
              />
            </View>

            {/* Product horizontal selector */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productChips}
            >
              {selectableProducts.map((p) => {
                const active = selectedProduct?.id === p.id;
                return (
                  <TouchableOpacity
                    key={p.id}
                    style={[styles.prodChip, active && styles.prodChipActive]}
                    onPress={() => setSelectedId(p.id)}
                  >
                    <Text
                      style={[
                        styles.prodChipName,
                        active && styles.prodChipNameActive,
                      ]}
                      numberOfLines={1}
                    >
                      {p.name}
                    </Text>
                    <Text
                      style={[
                        styles.prodChipSub,
                        active && styles.prodChipSubActive,
                      ]}
                    >
                      Stok: {p.stock} {p.unit}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {selectedProduct ? (
              <View style={styles.selectedSummary}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.summaryName}>{selectedProduct.name}</Text>
                  <Text style={styles.summaryMeta}>
                    Stok saat ini: {selectedProduct.stock} {selectedProduct.unit} • ROP:{' '}
                    {selectedRop}
                  </Text>
                </View>
                <View style={styles.unitBadge}>
                  <Text style={styles.unitBadgeText}>{selectedProduct.unit}</Text>
                </View>
              </View>
            ) : null}

            <View style={styles.formGroup}>
              <Text style={styles.label}>
                Jumlah Masuk ({selectedProduct?.unit || 'unit'}) *
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 20"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={7}
                value={quantity}
                onChangeText={(t) => setQuantity(t.replace(/[^0-9]/g, ''))}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Nama Pemasok / Distributor (Opsional)</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Distributor Tirta Jaya"
                placeholderTextColor="#9CA3AF"
                value={supplier}
                onChangeText={setSupplier}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Catatan (Opsional)</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: No. SJ-001 / batch baru"
                placeholderTextColor="#9CA3AF"
                value={note}
                onChangeText={setNote}
              />
            </View>

            <TouchableOpacity
              style={[styles.submitBtn, isSaving && styles.submitBtnDisabled]}
              disabled={isSaving}
              onPress={handleSubmit}
              activeOpacity={0.85}
            >
              <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
              <Text style={styles.submitBtnText}>
                {isSaving ? 'Menyimpan...' : 'Simpan Barang Masuk'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Recent Stock-In History */}
          <View style={styles.logsSection}>
            <Text style={styles.logsTitle}>
              Riwayat Barang Masuk ({stockInLogs.length})
            </Text>
            {stockInLogs.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="archive-outline" size={36} color="#D1D5DB" />
                <Text style={styles.emptyText}>Belum ada catatan barang masuk</Text>
              </View>
            ) : (
              stockInLogs.map((log) => (
                <View key={log.id} style={styles.logCard}>
                  <View style={styles.logTop}>
                    <Text style={styles.logProduct} numberOfLines={1}>
                      {log.productName}
                    </Text>
                    <View style={styles.qtyPill}>
                      <Text style={styles.qtyPillText}>
                        +{log.quantity} {log.unit}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.logMeta}>
                    Stok: {log.previousStock} → {log.newStock} {log.unit} • Pemasok:{' '}
                    {log.supplier}
                  </Text>
                  <Text style={styles.logTime}>
                    {formatDateTime(log.timestamp)} • {log.recordedBy}
                    {log.note ? ` • ${log.note}` : ''}
                  </Text>
                </View>
              ))
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 38,
    marginBottom: 10,
    gap: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#111827',
  },
  productChips: {
    paddingBottom: 12,
    gap: 8,
  },
  prodChip: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxWidth: 200,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  prodChipActive: {
    backgroundColor: '#ECFDF5',
    borderColor: '#059669',
  },
  prodChipName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
  },
  prodChipNameActive: {
    color: '#065F46',
  },
  prodChipSub: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  prodChipSubActive: {
    color: '#059669',
    fontWeight: '600',
  },
  selectedSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    marginBottom: 14,
  },
  summaryName: {
    fontSize: 13,
    fontWeight: '800',
    color: '#14532D',
  },
  summaryMeta: {
    fontSize: 11,
    color: '#166534',
    marginTop: 2,
  },
  unitBadge: {
    backgroundColor: '#059669',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  unitBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  formGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    height: 44,
    fontSize: 14,
    color: '#111827',
  },
  submitBtn: {
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 6,
  },
  submitBtnDisabled: {
    backgroundColor: '#9CA3AF',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  logsSection: {
    marginTop: 4,
  },
  logsTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#374151',
    marginBottom: 10,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyText: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 8,
  },
  logCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 8,
  },
  logTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  logProduct: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  qtyPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  qtyPillText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#15803D',
  },
  logMeta: {
    fontSize: 12,
    color: '#4B5563',
    marginTop: 4,
  },
  logTime: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
});
