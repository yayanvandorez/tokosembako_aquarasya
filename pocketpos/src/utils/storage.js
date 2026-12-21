import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  PRODUCTS: '@aqua_rasya_products_v5',
  TRANSACTIONS: '@aqua_rasya_transactions_v1',
  STOCK_IN_LOGS: '@aqua_rasya_stock_in_v1',
  AUTH_SESSION: '@aqua_rasya_session_v1',
};

/**
 * Default product catalog for Toko Sembako AQUA RASYA.
 * Includes standardized unit labels and ROP parameters:
 *   - avgDailyDemand (d): average daily sales estimate
 *   - leadTimeDays   (L): supplier delivery lead time in days
 *   - safetyStock   (SS): buffer stock to prevent stockouts
 */
export const INITIAL_PRODUCTS = [
  // --- ANEKA AIR MINERAL & MINUMAN KEMASAN ---
  {
    id: 'drink_01',
    name: 'Aqua Botol Sedang 600ml',
    category: 'Minuman',
    price: 3500,
    stock: 80,
    unit: 'Botol',
    sizeDetail: '600 ml',
    avgDailyDemand: 20,
    leadTimeDays: 2,
    safetyStock: 15,
    brandTag: 'AIR MINERAL',
    icon: 'bottle-soda-outline',
    color: '#0284C7',
    accentColor: '#E0F2FE',
    imageUrl: '',
  },
  {
    id: 'drink_02',
    name: 'Aqua Botol Besar 1500ml (1.5L)',
    category: 'Minuman',
    price: 6500,
    stock: 50,
    unit: 'Botol',
    sizeDetail: '1.5 L',
    avgDailyDemand: 12,
    leadTimeDays: 2,
    safetyStock: 10,
    brandTag: 'AIR MINERAL',
    icon: 'bottle-soda',
    color: '#0369A1',
    accentColor: '#DBEAFE',
    imageUrl: '',
  },
  {
    id: 'drink_03',
    name: 'Aqua Gelas 220ml (1 Dus / 48 cup)',
    category: 'Minuman',
    price: 33000,
    stock: 25,
    unit: 'Karton / Dus',
    sizeDetail: '48 cup',
    avgDailyDemand: 8,
    leadTimeDays: 3,
    safetyStock: 10,
    brandTag: 'AIR GELAS',
    icon: 'cup-water',
    color: '#0891B2',
    accentColor: '#CFFAFE',
    imageUrl: '',
  },
  {
    id: 'drink_04',
    name: 'Aqua Galon 19L (Refill / Isi Ulang)',
    category: 'Minuman',
    price: 20000,
    stock: 18,
    unit: 'Galon',
    sizeDetail: '19 L',
    avgDailyDemand: 10,
    leadTimeDays: 2,
    safetyStock: 10,
    brandTag: 'GALON REFILL',
    icon: 'water',
    color: '#1D4ED8',
    accentColor: '#DBEAFE',
    imageUrl: '',
  },
  {
    id: 'drink_05',
    name: 'Le Minerale Botol 600ml',
    category: 'Minuman',
    price: 3500,
    stock: 75,
    unit: 'Botol',
    sizeDetail: '600 ml',
    avgDailyDemand: 15,
    leadTimeDays: 2,
    safetyStock: 12,
    brandTag: 'AIR MINERAL',
    icon: 'bottle-soda-outline',
    color: '#0D9488',
    accentColor: '#CCFBF1',
    imageUrl: '',
  },
  {
    id: 'drink_06',
    name: 'Le Minerale Botol Besar 1500ml',
    category: 'Minuman',
    price: 6500,
    stock: 45,
    unit: 'Botol',
    sizeDetail: '1.5 L',
    avgDailyDemand: 10,
    leadTimeDays: 2,
    safetyStock: 10,
    brandTag: 'AIR MINERAL',
    icon: 'bottle-soda',
    color: '#0F766E',
    accentColor: '#CCFBF1',
    imageUrl: '',
  },
  {
    id: 'drink_07',
    name: 'Cleo Air Murni Botol 550ml',
    category: 'Minuman',
    price: 3000,
    stock: 60,
    unit: 'Botol',
    sizeDetail: '550 ml',
    avgDailyDemand: 12,
    leadTimeDays: 2,
    safetyStock: 10,
    brandTag: 'AIR MURNI',
    icon: 'water-outline',
    color: '#EA580C',
    accentColor: '#FFEDD5',
    imageUrl: '',
  },
  {
    id: 'drink_08',
    name: 'Pocari Sweat Botol 500ml',
    category: 'Minuman',
    price: 7500,
    stock: 40,
    unit: 'Botol',
    sizeDetail: '500 ml',
    avgDailyDemand: 8,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'ISOTONIK',
    icon: 'lightning-bolt',
    color: '#2563EB',
    accentColor: '#DBEAFE',
    imageUrl: '',
  },
  {
    id: 'drink_09',
    name: 'Larutan Cap Kaki Tiga 320ml',
    category: 'Minuman',
    price: 7000,
    stock: 35,
    unit: 'Kaleng',
    sizeDetail: '320 ml',
    avgDailyDemand: 6,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'PENYEGAR',
    icon: 'bottle-tonic',
    color: '#16A34A',
    accentColor: '#DCFCE7',
    imageUrl: '',
  },
  {
    id: 'drink_10',
    name: 'You C1000 Vitamin Orange 140ml',
    category: 'Minuman',
    price: 7500,
    stock: 30,
    unit: 'Botol',
    sizeDetail: '140 ml',
    avgDailyDemand: 6,
    leadTimeDays: 3,
    safetyStock: 6,
    brandTag: 'VITAMIN C',
    icon: 'bottle-tonic',
    color: '#D97706',
    accentColor: '#FEF3C7',
    imageUrl: '',
  },
  {
    id: 'drink_11',
    name: 'Teh Pucuk Harum 350ml',
    category: 'Minuman',
    price: 4000,
    stock: 90,
    unit: 'Botol',
    sizeDetail: '350 ml',
    avgDailyDemand: 18,
    leadTimeDays: 2,
    safetyStock: 15,
    brandTag: 'TEH BOTOL',
    icon: 'tea-outline',
    color: '#92400E',
    accentColor: '#FEF3C7',
    imageUrl: '',
  },
  {
    id: 'drink_12',
    name: 'Teh Botol Sosro Kotak 250ml',
    category: 'Minuman',
    price: 3500,
    stock: 65,
    unit: 'Pcs',
    sizeDetail: '250 ml',
    avgDailyDemand: 12,
    leadTimeDays: 2,
    safetyStock: 12,
    brandTag: 'TEH KOTAK',
    icon: 'tea',
    color: '#B45309',
    accentColor: '#FFEDD5',
    imageUrl: '',
  },
  {
    id: 'drink_13',
    name: 'Susu Bear Brand Steril 189ml',
    category: 'Minuman',
    price: 10500,
    stock: 40,
    unit: 'Kaleng',
    sizeDetail: '189 ml',
    avgDailyDemand: 9,
    leadTimeDays: 3,
    safetyStock: 10,
    brandTag: 'SUSU STERIL',
    icon: 'cow',
    color: '#475569',
    accentColor: '#F1F5F9',
    imageUrl: '',
  },
  {
    id: 'drink_14',
    name: 'Ultra Milk Cokelat 250ml',
    category: 'Minuman',
    price: 6000,
    stock: 45,
    unit: 'Pcs',
    sizeDetail: '250 ml',
    avgDailyDemand: 10,
    leadTimeDays: 2,
    safetyStock: 10,
    brandTag: 'SUSU UHT',
    icon: 'glass-pint-outline',
    color: '#78350F',
    accentColor: '#FEF3C7',
    imageUrl: '',
  },
  {
    id: 'drink_15',
    name: 'Kopi Kapal Api Spesial Mix (10 Sachet)',
    category: 'Minuman',
    price: 14500,
    stock: 50,
    unit: 'Renteng',
    sizeDetail: '10 sachet',
    avgDailyDemand: 10,
    leadTimeDays: 3,
    safetyStock: 10,
    brandTag: 'KOPI SACHET',
    icon: 'coffee',
    color: '#3F2E21',
    accentColor: '#F5EFEA',
    imageUrl: '',
  },
  {
    id: 'drink_16',
    name: 'Teh Celup Sariwangi (Isi 25)',
    category: 'Minuman',
    price: 7500,
    stock: 45,
    unit: 'Bungkus',
    sizeDetail: 'Isi 25',
    avgDailyDemand: 7,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'TEH CELUP',
    icon: 'tea',
    color: '#0F766E',
    accentColor: '#CCFBF1',
    imageUrl: '',
  },
  {
    id: 'drink_17',
    name: 'Susu Kental Manis Frisian Flag',
    category: 'Minuman',
    price: 13000,
    stock: 40,
    unit: 'Kaleng',
    sizeDetail: '370 g',
    avgDailyDemand: 7,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'SKM KALENG',
    icon: 'cup',
    color: '#1E40AF',
    accentColor: '#DBEAFE',
    imageUrl: '',
  },

  // --- SEMBAKO ---
  {
    id: 'sem_01',
    name: 'Beras Pandan Wangi 5kg',
    category: 'Sembako',
    price: 72000,
    stock: 25,
    unit: 'Kg',
    sizeDetail: '5 kg/karung',
    avgDailyDemand: 5,
    leadTimeDays: 4,
    safetyStock: 10,
    brandTag: 'BERAS',
    icon: 'rice',
    color: '#15803D',
    accentColor: '#DCFCE7',
    imageUrl: '',
  },
  {
    id: 'sem_02',
    name: 'Minyak Goreng Sania 2L',
    category: 'Sembako',
    price: 36000,
    stock: 35,
    unit: 'Pouch',
    sizeDetail: '2 L',
    avgDailyDemand: 8,
    leadTimeDays: 3,
    safetyStock: 10,
    brandTag: 'MINYAK',
    icon: 'oil',
    color: '#CA8A04',
    accentColor: '#FEF9C3',
    imageUrl: '',
  },
  {
    id: 'sem_03',
    name: 'Gula Pasir Gulaku 1kg',
    category: 'Sembako',
    price: 18000,
    stock: 40,
    unit: 'Kg',
    sizeDetail: '1 kg',
    avgDailyDemand: 9,
    leadTimeDays: 3,
    safetyStock: 10,
    brandTag: 'GULA PASIR',
    icon: 'cube-outline',
    color: '#059669',
    accentColor: '#D1FAE5',
    imageUrl: '',
  },
  {
    id: 'sem_04',
    name: 'Telur Ayam Negeri (1kg)',
    category: 'Sembako',
    price: 28000,
    stock: 30,
    unit: 'Kg',
    sizeDetail: '1 kg',
    avgDailyDemand: 8,
    leadTimeDays: 2,
    safetyStock: 10,
    brandTag: 'TELUR',
    icon: 'egg',
    color: '#C2410C',
    accentColor: '#FFEDD5',
    imageUrl: '',
  },

  // --- MAKANAN & SNACK ---
  {
    id: 'food_01',
    name: 'Indomie Goreng Spesial',
    category: 'Makanan & Snack',
    price: 3500,
    stock: 120,
    unit: 'Bungkus',
    sizeDetail: '85 g',
    avgDailyDemand: 35,
    leadTimeDays: 2,
    safetyStock: 25,
    brandTag: 'MIE GORENG',
    icon: 'noodles',
    color: '#DC2626',
    accentColor: '#FEE2E2',
    imageUrl: '',
  },
  {
    id: 'food_02',
    name: 'Indomie Kuah Soto Mie',
    category: 'Makanan & Snack',
    price: 3500,
    stock: 95,
    unit: 'Bungkus',
    sizeDetail: '70 g',
    avgDailyDemand: 25,
    leadTimeDays: 2,
    safetyStock: 20,
    brandTag: 'MIE KUAH',
    icon: 'bowl-mix',
    color: '#EA580C',
    accentColor: '#FFEDD5',
    imageUrl: '',
  },

  // --- KEBUTUHAN RUMAH & BUMBU ---
  {
    id: 'home_01',
    name: 'Sabun Cuci Piring Sunlight 650ml',
    category: 'Kebutuhan Rumah',
    price: 15500,
    stock: 30,
    unit: 'Pouch',
    sizeDetail: '650 ml',
    avgDailyDemand: 5,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'CUCI PIRING',
    icon: 'silverware-clean',
    color: '#16A34A',
    accentColor: '#DCFCE7',
    imageUrl: '',
  },
  {
    id: 'home_02',
    name: 'Deterjen Rinso Anti Noda 770g',
    category: 'Kebutuhan Rumah',
    price: 22000,
    stock: 25,
    unit: 'Pouch',
    sizeDetail: '770 g',
    avgDailyDemand: 4,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'DETERJEN',
    icon: 'tshirt-crew-outline',
    color: '#2563EB',
    accentColor: '#DBEAFE',
    imageUrl: '',
  },
  {
    id: 'bumbu_01',
    name: 'Kecap Manis Bango 520ml',
    category: 'Bumbu Dapur',
    price: 24000,
    stock: 20,
    unit: 'Botol',
    sizeDetail: '520 ml',
    avgDailyDemand: 4,
    leadTimeDays: 3,
    safetyStock: 8,
    brandTag: 'KECAP MANIS',
    icon: 'bottle-wine',
    color: '#374151',
    accentColor: '#F3F4F6',
    imageUrl: '',
  },
];

const normalizeProduct = (raw) => {
  if (!raw || typeof raw !== 'object' || !raw.id || !raw.name) {
    return null;
  }
  return {
    ...raw,
    id: String(raw.id),
    name: String(raw.name),
    category: raw.category ? String(raw.category) : 'Sembako',
    price: Number(raw.price) > 0 ? Math.round(Number(raw.price)) : 0,
    stock: Number(raw.stock) >= 0 ? Math.floor(Number(raw.stock)) : 0,
    imageUrl: typeof raw.imageUrl === 'string' ? raw.imageUrl.trim() : '',
    unit: typeof raw.unit === 'string' && raw.unit.trim() ? raw.unit.trim() : 'Pcs',
    sizeDetail: typeof raw.sizeDetail === 'string' ? raw.sizeDetail.trim() : '',
    avgDailyDemand:
      Number(raw.avgDailyDemand) >= 0 ? Number(raw.avgDailyDemand) : 5,
    leadTimeDays: Number(raw.leadTimeDays) >= 0 ? Number(raw.leadTimeDays) : 2,
    safetyStock: Number(raw.safetyStock) >= 0 ? Math.floor(Number(raw.safetyStock)) : 5,
  };
};

export const loadStoredProducts = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (json !== null) {
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed)) {
        return parsed.map(normalizeProduct).filter(Boolean);
      }
    }
    await AsyncStorage.setItem(
      STORAGE_KEYS.PRODUCTS,
      JSON.stringify(INITIAL_PRODUCTS)
    );
    return INITIAL_PRODUCTS;
  } catch (error) {
    console.error('Error loading products from storage:', error);
    return INITIAL_PRODUCTS;
  }
};

export const saveStoredProducts = async (products) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return { ok: true };
  } catch (error) {
    console.error('Error saving products to storage:', error);
    return { ok: false, error: error?.message || 'Gagal menyimpan data produk.' };
  }
};

export const loadStoredTransactions = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (json !== null) {
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (tx) => tx && typeof tx === 'object' && tx.id && Array.isArray(tx.items)
        );
      }
    }
    return [];
  } catch (error) {
    console.error('Error loading transactions from storage:', error);
    return [];
  }
};

export const saveStoredTransactions = async (transactions) => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.TRANSACTIONS,
      JSON.stringify(transactions)
    );
    return { ok: true };
  } catch (error) {
    console.error('Error saving transactions to storage:', error);
    return {
      ok: false,
      error: error?.message || 'Gagal menyimpan riwayat transaksi.',
    };
  }
};

export const loadStoredStockInLogs = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.STOCK_IN_LOGS);
    if (json !== null) {
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed)) {
        return parsed.filter((entry) => entry && typeof entry === 'object' && entry.id);
      }
    }
    return [];
  } catch (error) {
    console.error('Error loading stock-in logs:', error);
    return [];
  }
};

export const saveStoredStockInLogs = async (logs) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.STOCK_IN_LOGS, JSON.stringify(logs));
    return { ok: true };
  } catch (error) {
    console.error('Error saving stock-in logs:', error);
    return { ok: false, error: error?.message || 'Gagal menyimpan log barang masuk.' };
  }
};

export const loadStoredSession = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
    if (json !== null) {
      const parsed = JSON.parse(json);
      if (parsed && parsed.username && parsed.role) {
        return parsed;
      }
    }
    return null;
  } catch (error) {
    console.error('Error loading auth session:', error);
    return null;
  }
};

export const saveStoredSession = async (session) => {
  try {
    if (!session) {
      await AsyncStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    } else {
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session));
    }
    return { ok: true };
  } catch (error) {
    console.error('Error saving auth session:', error);
    return { ok: false, error: error?.message || 'Gagal menyimpan sesi login.' };
  }
};
