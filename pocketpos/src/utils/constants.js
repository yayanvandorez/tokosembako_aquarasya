/**
 * Shared constants for Toko Sembako AQUA RASYA (PocketPOS)
 */

export const STORE_INFO = {
  name: 'AQUA RASYA',
  receiptTitle: 'TOKO SEMBAKO AQUA RASYA',
  tagline: 'Sembako, Air Mineral, Kebutuhan Rumah Tangga & Grosir',
  address: 'Jl. Pasar Baru No. 45, Indonesia',
  phone: '(021) 7890-1234',
  cashier: 'Kasir Utama',
  footerNote:
    'Terima kasih telah berbelanja di AQUA RASYA!\nBarang yang sudah dibeli tidak dapat ditukar kecuali ada perjanjian.',
};

export const PRODUCT_CATEGORIES = [
  'Sembako',
  'Makanan & Snack',
  'Minuman',
  'Kebutuhan Rumah',
  'Bumbu Dapur',
];

export const FILTER_CATEGORIES = ['Semua', ...PRODUCT_CATEGORIES];

export const PRODUCT_UNITS = [
  'Pcs',
  'Botol',
  'Galon',
  'Gelas / Cup',
  'Karton / Dus',
  'Renteng',
  'Kg',
  'Liter',
  'Pouch',
  'Kaleng',
  'Bungkus',
];

export const TAX_RATE = 0.1; // 10% PPN

export const QUICK_CASH_AMOUNTS = [20000, 50000, 100000];

// SAW weights for restock priority calculation (sum = 1.00)
export const SAW_WEIGHTS = {
  gap: 0.4, // C1 (benefit): kekurangan stok dibanding ROP = max(0, ROP - stok)
  demand: 0.3, // C2 (benefit): rata-rata penjualan harian (d)
  leadTime: 0.2, // C3 (benefit): waktu tunggu pemasok dalam hari (L)
  price: 0.1, // C4 (cost): harga satuan barang (min/price)
};

// Demo accounts for offline local role-based access (Admin & Kasir)
// Note: for academic/demo prototype only — do not use hardcoded passwords in production.
export const DEMO_ACCOUNTS = [
  {
    username: 'admin',
    password: 'admin123',
    name: 'Admin AQUA RASYA',
    role: 'admin',
    roleLabel: 'Admin / Pemilik',
  },
  {
    username: 'kasir',
    password: 'kasir123',
    name: 'Kasir AQUA RASYA',
    role: 'kasir',
    roleLabel: 'Kasir',
  },
];
