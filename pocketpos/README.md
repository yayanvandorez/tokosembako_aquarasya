# PocketPOS - Aplikasi Kasir Mobile (React Native)

Aplikasi Kasir / *Point of Sale* (POS) mobile modern yang dibangun menggunakan **JavaScript** dan **React Native (Expo)** untuk keperluan tugas perkuliahan (Pemrograman Mobile / PBO / Rekayasa Perangkat Lunak).

---

## 📱 Fitur Utama Aplikasi

1. **Katalog & Terminal Kasir (`PosScreen`)**:
   * Grid katalog produk dengan foto, harga, dan indikator sisa stok.
   * Pencarian menu secara *real-time*.
   * Filter kategori (Semua, Kopi, Non-Kopi, Makanan, Cemilan).
   * Floating Cart Bar yang menampilkan jumlah item dan total belanja secara langsung.
2. **Keranjang & Kalkulator Pembayaran (`CartScreen`)**:
   * Tambah/kurang kuantitas item dengan validasi batas stok.
   * Toggle opsional PPN 10%.
   * Tombol cepat uang tunai (Uang Pas, 20rb, 50rb, 100rb).
   * Kalkulator otomatis untuk menghitung uang kembalian atau kekurangan uang.
3. **Struk Transaksi Digital (`ReceiptScreen`)**:
   * Tampilan nota kasir lengkap dengan nomor invoice unik (`TRX-YYMMDD-XXXX`), tanggal, nama kasir, rincian barang, dan nominal kembalian.
   * Fitur **Bagikan Struk** (berbagi teks nota ke WhatsApp / aplikasi lain via fitur *native share*).
4. **Manajemen Produk / Master Data CRUD (`ProductsScreen` & `AddEditProductScreen`)**:
   * Menampilkan daftar seluruh produk dengan stok saat ini.
   * Tambah produk baru & ubah produk (nama, kategori, harga, stok, URL foto).
   * Hapus produk dengan konfirmasi.
   * Tombol **Reset ke Data Awal** untuk mempermudah demonstrasi presentasi kepada dosen.
5. **Laporan & Riwayat Penjualan (`HistoryScreen`)**:
   * Kartu ringkasan: **Total Omset Hari Ini (Rp)** dan **Jumlah Transaksi Hari Ini**.
   * Riwayat seluruh nota penjualan sebelumnya (dapat diklik untuk membuka kembali struk belanja).
6. **Penyimpanan Offline (AsyncStorage)**:
   * Seluruh perubahan data produk, stok, dan riwayat transaksi tersimpan secara lokal dan tidak hilang saat aplikasi ditutup.

---

## 🚀 Cara Menjalankan Aplikasi

Pastikan Node.js sudah terpasang di komputer Anda.

1. Buka terminal dan masuk ke folder `pocketpos`:
   ```bash
   cd pocketpos
   ```

2. Jalankan Expo Development Server:
   ```bash
   npx expo start
   ```
   *(atau `npm start`)*

3. **Cara Mengetes di HP Anda (Paling Mudah)**:
   * Pasang aplikasi **Expo Go** dari Google Play Store (Android) atau App Store (iOS).
   * Sambungkan HP dan komputer ke jaringan Wi-Fi yang sama.
   * Scan **QR Code** yang muncul di terminal menggunakan kamera HP / aplikasi Expo Go.
   * Aplikasi akan langsung terbuka di HP Anda!

4. **Cara Menjalankan di Web Browser (Opsional)**:
   * Tekan tombol `w` di terminal untuk membuka versi Web.

---

## 📂 Struktur Arsitektur Kode

```text
pocketpos/
├── App.js                   # Root Component & Context Provider Wrapper
├── package.json             # Konfigurasi dependensi Expo & React Native
└── src/
    ├── components/          # Komponen UI modular
    │   ├── CartItemCard.js  # Komponen baris keranjang belanja
    │   ├── Header.js        # Komponen header layar
    │   └── ProductCard.js   # Kartu produk dengan badge stok & kategori
    ├── context/             # State Management (React Context API)
    │   ├── CartContext.js   # Logika keranjang, pajak, kuantitas
    │   ├── ProductContext.js# Logika produk, CRUD, pengurangan stok
    │   └── TransactionContext.js # Logika riwayat transaksi & omset
    ├── navigation/
    │   └── AppNavigator.js  # Bottom Tab Navigation + Stack Navigation
    ├── screens/
    │   ├── AddEditProductScreen.js # Formulir tambah & ubah produk
    │   ├── CartScreen.js    # Layar keranjang & kasir pembayaran
    │   ├── HistoryScreen.js # Layar rekap omset & riwayat penjualan
    │   ├── PosScreen.js     # Layar utama katalog menu
    │   ├── ProductsScreen.js# Layar kelola data master produk
    │   └── ReceiptScreen.js # Layar nota struk belanja digital
    └── utils/
        ├── formatters.js    # Format mata uang Rupiah & tanggal
        └── storage.js       # Persistent storage helper (AsyncStorage)
```

---

## 🎓 Poin Penilaian Dosen yang Terpenuhi

* **PBO & Clean Architecture**: Pemisahan logika data (*Context & Utility*), antarmuka (*Screens & Components*), dan perutean (*Navigation*).
* **Operasi CRUD Lengkap**: Create, Read, Update, Delete pada menu makanan/minuman.
* **Perhitungan Matematika Bisnis**: Subtotal kuantitas, pajak persentase, nominal tunai, dan kembalian.
* **Manajemen State Dinamis**: Sinkronisasi waktu nyata antara katalog produk, badge keranjang di tab bar, dan riwayat transaksi.
* **Penyimpanan Lokal (Persistence)**: Menggunakan `@react-native-async-storage/async-storage` tanpa ketergantungan koneksi internet (*Offline-First*).

