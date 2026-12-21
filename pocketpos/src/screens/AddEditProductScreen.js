import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../context/ProductContext';
import { PRODUCT_CATEGORIES, PRODUCT_UNITS } from '../utils/constants';
import { isValidHttpUrl } from '../utils/formatters';
import { getLocalProductImage } from '../utils/productImages';
import { calculateROP } from '../utils/inventoryMath';
import { showAlert } from '../utils/dialog';

export const AddEditProductScreen = ({ route, navigation }) => {
  const { addProduct, updateProduct } = useProducts();
  const editingProduct = route.params?.product;

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Sembako');
  const [unit, setUnit] = useState('Pcs');
  const [sizeDetail, setSizeDetail] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [avgDailyDemand, setAvgDailyDemand] = useState('5');
  const [leadTimeDays, setLeadTimeDays] = useState('2');
  const [safetyStock, setSafetyStock] = useState('5');
  const [imageUrl, setImageUrl] = useState('');
  const [previewError, setPreviewError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name || '');
      setCategory(editingProduct.category || 'Sembako');
      setUnit(editingProduct.unit || 'Pcs');
      setSizeDetail(editingProduct.sizeDetail || '');
      setPrice(String(editingProduct.price ?? ''));
      setStock(String(editingProduct.stock ?? ''));
      setAvgDailyDemand(String(editingProduct.avgDailyDemand ?? 5));
      setLeadTimeDays(String(editingProduct.leadTimeDays ?? 2));
      setSafetyStock(String(editingProduct.safetyStock ?? 5));
      setImageUrl(editingProduct.imageUrl || '');
    }
  }, [editingProduct]);

  useEffect(() => {
    setPreviewError(false);
  }, [imageUrl]);

  const liveRop = calculateROP({
    avgDailyDemand: Number(avgDailyDemand) || 0,
    leadTimeDays: Number(leadTimeDays) || 0,
    safetyStock: Number(safetyStock) || 0,
  });

  const handleSave = async () => {
    if (isSaving) return;

    const trimmedName = name.trim();
    const trimmedUrl = imageUrl.trim();
    const numericPrice = Number(price);
    const numericStock = Number(stock);

    if (!trimmedName) {
      showAlert('Validasi Gagal', 'Nama barang tidak boleh kosong.');
      return;
    }
    if (!price || isNaN(numericPrice) || numericPrice <= 0) {
      showAlert(
        'Validasi Gagal',
        'Harga barang harus berupa angka valid di atas 0.'
      );
      return;
    }
    if (stock === '' || isNaN(numericStock) || numericStock < 0) {
      showAlert('Validasi Gagal', 'Stok barang tidak boleh kurang dari 0.');
      return;
    }
    if (trimmedUrl && !isValidHttpUrl(trimmedUrl)) {
      showAlert(
        'URL Foto Tidak Valid',
        'URL foto harus diawali http:// atau https://, atau kosongkan untuk memakai ikon/foto bawaan.'
      );
      return;
    }

    const payload = {
      name: trimmedName,
      category,
      unit,
      sizeDetail: sizeDetail.trim(),
      price: Math.round(numericPrice),
      stock: Math.floor(numericStock),
      avgDailyDemand: Math.max(0, Number(avgDailyDemand) || 0),
      leadTimeDays: Math.max(0, Number(leadTimeDays) || 0),
      safetyStock: Math.max(0, Math.floor(Number(safetyStock) || 0)),
      imageUrl: trimmedUrl,
    };

    setIsSaving(true);
    try {
      if (editingProduct) {
        const res = await updateProduct(editingProduct.id, payload);
        if (!res.ok) {
          showAlert('Gagal Menyimpan', res.error);
          return;
        }
        showAlert('Sukses', 'Data barang berhasil diperbarui!', () =>
          navigation.goBack()
        );
      } else {
        const res = await addProduct(payload);
        if (!res.ok) {
          showAlert('Gagal Menyimpan', res.error);
          return;
        }
        showAlert('Sukses', 'Barang baru berhasil ditambahkan!', () =>
          navigation.goBack()
        );
      }
    } finally {
      setIsSaving(false);
    }
  };

  const canPreviewUrl = isValidHttpUrl(imageUrl);
  const localPreview =
    !canPreviewUrl && editingProduct ? getLocalProductImage(editingProduct.id) : null;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {editingProduct ? 'Ubah Data Barang' : 'Tambah Barang Baru'}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Nama Barang */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Nama Barang Sembako *</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: Minyak Goreng Sania 2L"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Kategori */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Kategori Barang</Text>
            <View style={styles.chipWrap}>
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setCategory(cat)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Satuan Baku */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Satuan Barang Baku *</Text>
            <View style={styles.chipWrap}>
              {PRODUCT_UNITS.map((u) => {
                const active = unit === u;
                return (
                  <TouchableOpacity
                    key={u}
                    style={[styles.unitChip, active && styles.unitChipActive]}
                    onPress={() => setUnit(u)}
                  >
                    <Text
                      style={[
                        styles.unitChipText,
                        active && styles.unitChipTextActive,
                      ]}
                    >
                      {u}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Detail Ukuran */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Detail Ukuran / Isi (Opsional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: 600 ml, 10 sachet, 48 cup"
              placeholderTextColor="#9CA3AF"
              value={sizeDetail}
              onChangeText={setSizeDetail}
            />
          </View>

          {/* Harga & Stok Row */}
          <View style={styles.row}>
            <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>Harga Jual (Rp) *</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 36000"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={10}
                value={price}
                onChangeText={(t) => setPrice(t.replace(/[^0-9]/g, ''))}
              />
            </View>

            <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>
                {editingProduct ? 'Stok Saat Ini *' : 'Stok Awal *'}
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 50"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                maxLength={7}
                value={stock}
                onChangeText={(t) => setStock(t.replace(/[^0-9]/g, ''))}
              />
            </View>
          </View>

          {/* ROP Parameter Card */}
          <View style={styles.ropCard}>
            <View style={styles.ropHeader}>
              <Ionicons name="analytics-outline" size={18} color="#065F46" />
              <Text style={styles.ropTitle}>Parameter Reorder Point (ROP)</Text>
            </View>
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.ropLabel}>Jual / Hari (d)</Text>
                <TextInput
                  style={styles.ropInput}
                  keyboardType="number-pad"
                  maxLength={5}
                  value={avgDailyDemand}
                  onChangeText={(t) => setAvgDailyDemand(t.replace(/[^0-9]/g, ''))}
                />
              </View>
              <View style={{ flex: 1, marginHorizontal: 3 }}>
                <Text style={styles.ropLabel}>Lead Time (L)</Text>
                <TextInput
                  style={styles.ropInput}
                  keyboardType="number-pad"
                  maxLength={3}
                  value={leadTimeDays}
                  onChangeText={(t) => setLeadTimeDays(t.replace(/[^0-9]/g, ''))}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text style={styles.ropLabel}>Safety Stock (SS)</Text>
                <TextInput
                  style={styles.ropInput}
                  keyboardType="number-pad"
                  maxLength={5}
                  value={safetyStock}
                  onChangeText={(t) => setSafetyStock(t.replace(/[^0-9]/g, ''))}
                />
              </View>
            </View>
            <Text style={styles.ropPreview}>
              ROP Otomatis = ({Number(avgDailyDemand) || 0} × {Number(leadTimeDays) || 0}) +{' '}
              {Number(safetyStock) || 0} = <Text style={styles.ropResult}>{liveRop} {unit}</Text>
            </Text>
          </View>

          {/* Image URL */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>URL Foto Barang (Opsional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Kosongkan untuk memakai foto/ikon bawaan"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              autoCorrect={false}
              value={imageUrl}
              onChangeText={setImageUrl}
            />
          </View>

          {/* Image Preview */}
          {canPreviewUrl ? (
            <View style={styles.previewContainer}>
              <Text style={styles.previewLabel}>Pratinjau Foto:</Text>
              {previewError ? (
                <View style={styles.previewErrorBox}>
                  <Ionicons name="image-outline" size={28} color="#DC2626" />
                  <Text style={styles.previewErrorText}>
                    URL foto tidak dapat dimuat — foto/ikon bawaan akan digunakan.
                  </Text>
                </View>
              ) : (
                <Image
                  source={{ uri: imageUrl.trim() }}
                  style={styles.previewImage}
                  resizeMode="cover"
                  onError={() => setPreviewError(true)}
                />
              )}
            </View>
          ) : localPreview ? (
            <View style={styles.previewContainer}>
              <Text style={styles.previewLabel}>Foto Produk Bawaan:</Text>
              <View style={styles.localPreviewWrap}>
                <Image
                  source={localPreview}
                  style={styles.previewImageContained}
                  resizeMode="contain"
                />
              </View>
            </View>
          ) : null}

          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
            disabled={isSaving}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle-outline" size={22} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>
              {isSaving
                ? 'Menyimpan...'
                : editingProduct
                  ? 'Simpan Perubahan'
                  : 'Tambah Barang Sekarang'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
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
    padding: 20,
    paddingBottom: 40,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    height: 46,
    fontSize: 14,
    color: '#111827',
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  chipActive: {
    backgroundColor: '#059669',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  unitChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  unitChipActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#2563EB',
  },
  unitChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  unitChipTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
  },
  ropCard: {
    backgroundColor: '#ECFDF5',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    marginBottom: 16,
  },
  ropHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  ropTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#065F46',
  },
  ropLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#047857',
    marginBottom: 4,
  },
  ropInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 10,
    height: 40,
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  ropPreview: {
    fontSize: 12,
    color: '#065F46',
    marginTop: 10,
    textAlign: 'center',
  },
  ropResult: {
    fontWeight: '900',
    color: '#047857',
  },
  previewContainer: {
    marginBottom: 20,
  },
  previewLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
  },
  previewImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  localPreviewWrap: {
    width: '100%',
    height: 170,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 8,
  },
  previewImageContained: {
    width: '100%',
    height: '100%',
  },
  previewErrorBox: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
    gap: 6,
  },
  previewErrorText: {
    fontSize: 12,
    color: '#991B1B',
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: '#059669',
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
    elevation: 3,
  },
  saveButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
