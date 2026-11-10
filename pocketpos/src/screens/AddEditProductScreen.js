import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../context/ProductContext';

const CATEGORIES = [
  'Sembako',
  'Makanan & Snack',
  'Minuman',
  'Kebutuhan Rumah',
  'Bumbu Dapur',
];

export const AddEditProductScreen = ({ route, navigation }) => {
  const { addProduct, updateProduct } = useProducts();
  const editingProduct = route.params?.product;

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Sembako');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setPrice(editingProduct.price.toString());
      setStock(editingProduct.stock.toString());
      setImageUrl(editingProduct.imageUrl || '');
    }
  }, [editingProduct]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Validasi Gagal', 'Nama barang tidak boleh kosong.');
      return;
    }
    if (!price || isNaN(price) || Number(price) <= 0) {
      Alert.alert('Validasi Gagal', 'Harga barang harus berupa angka valid di atas 0.');
      return;
    }
    if (!stock || isNaN(stock) || Number(stock) < 0) {
      Alert.alert('Validasi Gagal', 'Stok barang tidak boleh kurang dari 0.');
      return;
    }

    const payload = {
      name: name.trim(),
      category,
      price: Number(price),
      stock: Number(stock),
      imageUrl: imageUrl.trim() || undefined,
    };

    if (editingProduct) {
      await updateProduct(editingProduct.id, payload);
      Alert.alert('Sukses', 'Data barang berhasil diperbarui!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } else {
      await addProduct(payload);
      Alert.alert('Sukses', 'Barang baru berhasil ditambahkan!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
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
      >
        {/* Nama Barang */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nama Barang Kelontong *</Text>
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
          <View style={styles.categoryRow}>
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catChip, active && styles.catChipActive]}
                  onPress={() => setCategory(cat)}
                >
                  <Text
                    style={[styles.catChipText, active && styles.catChipTextActive]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Harga & Stok Row */}
        <View style={styles.row}>
          <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Harga Jual (Rp) *</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: 36000"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={price}
              onChangeText={(t) => setPrice(t.replace(/[^0-9]/g, ''))}
            />
          </View>

          <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>Stok Awal *</Text>
            <TextInput
              style={styles.input}
              placeholder="Contoh: 50"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={stock}
              onChangeText={(t) => setStock(t.replace(/[^0-9]/g, ''))}
            />
          </View>
        </View>

        {/* Image URL */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>URL Foto Barang (Opsional)</Text>
          <TextInput
            style={styles.input}
            placeholder="https://images.unsplash.com/..."
            placeholderTextColor="#9CA3AF"
            value={imageUrl}
            onChangeText={setImageUrl}
          />
        </View>

        {/* Image Preview */}
        {imageUrl ? (
          <View style={styles.previewContainer}>
            <Text style={styles.previewLabel}>Pratinjau Foto:</Text>
            <Image
              source={{ uri: imageUrl }}
              style={styles.previewImage}
              resizeMode="cover"
            />
          </View>
        ) : null}

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Ionicons name="checkmark-circle-outline" size={22} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>
            {editingProduct ? 'Simpan Perubahan' : 'Tambah Barang Sekarang'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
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
    marginBottom: 18,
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
    height: 48,
    fontSize: 15,
    color: '#111827',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  catChipActive: {
    backgroundColor: '#059669',
  },
  catChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
  },
  catChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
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
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
