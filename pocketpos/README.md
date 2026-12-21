# AQUA RASYA - Aplikasi Kasir & Manajemen Stok Sembako (React Native / Expo)

Aplikasi Kasir / *Point of Sale* (POS) dan manajemen stok **offline-first** untuk toko sembako **AQUA RASYA**, dibangun menggunakan **JavaScript** dan **React Native (Expo)**.

---

## 🔐 Akun Demo (Mode Offline Lokal)

> *Catatan: Autentikasi lokal ini ditujukan untuk simulasi/presentasi tugas perkuliahan dan bukan keamanan server produksi.*

| Peran | Username | Password | Hak Akses |
| :--- | :--- | :--- | :--- |
| **Admin / Pemilik** | `admin` | `admin123` | Akses penuh: `Kasir`, `Keranjang`, `Produk` (CRUD + Barang Masuk + Reset), `Restok` (SAW & ROP), `Riwayat` (+ Ekspor CSV & Hapus) |
| **Kasir** | `kasir` | `kasir123` | Fokus transaksi: `Kasir`, `Keranjang`, `Riwayat` (lihat, salin/cetak struk & ekspor CSV; tanpa akses CRUD/hapus riwayat) |

---

## 📱 Fitur Utama

1. **Login & Hak Akses Peran (`AuthContext` & `LoginScreen`)**:
   * Pemisahan akses menu antara **Admin / Pemilik** dan **Kasir**.
   * Sesi login tersimpan lokal di `AsyncStorage`, lengkap dengan tombol keluar (*logout*).
2. **Terminal Kasir & Katalog Barang (`PosScreen`)**:
   * 26 produk sembako & aneka air mineral dengan **foto produk lokal (`assets/products/`)**.
   * Pencarian barang *real-time*, filter kategori, label satuan baku (`Botol`, `Galon`, `Karton / Dus`, `Renteng`, `Kg`, `Pouch`, `Kaleng`, `Bungkus`), serta badge status stok berbasis **ROP** (`RESTOK` / `KRITIS` / `HABIS`).
3. **Keranjang & Pembayaran (`CartScreen`)**:
   * Sinkronisasi langsung dengan `ProductContext` (harga, stok, satuan, & penghapusan otomatis).
   * Menampilkan satuan barang jelas di setiap item (`Rp X / Botol`, `Rp X / Karton / Dus`).
   * Toggle PPN 10%, tombol nominal cepat, kalkulator kembalian, proteksi *double-tap* checkout, dan generator nomor invoice bebas duplikat (`0 collisions` pada uji 10.000×).
4. **Struk Digital (`ReceiptScreen`)**:
   * Menampilkan satuan barang, kasir yang login, **Bagikan Struk** (mobile), **Salin Struk** & **Cetak** (`window.print()`) di web.
5. **Manajemen Barang & Input Barang Masuk (`ProductsScreen`, `AddEditProductScreen`, `StockInScreen`)**:
   * Form CRUD lengkap dengan **pilihan satuan baku**, detail ukuran, dan **parameter ROP live** (`d`, `L`, `SS` → preview otomatis).
   * Filter cepat **`Perlu Restok`** berbasis ROP.
   * Modul khusus **Input Barang Masuk** yang menambah stok secara otomatis dan mencatat **riwayat pemasok/waktu** di `AsyncStorage`.
6. **Prioritas Restok SAW & ROP (`RestockScreen` & `inventoryMath.js`)**:
   * Menghitung **ROP = (d × L) + SS** dan **ranking prioritas restok metode SAW** (`gap: 0.40`, `d: 0.30`, `L: 0.20`, `harga cost: 0.10`).
   * Status otomatis: **Kritis** (`stok <= SS`), **Perlu Restok** (`stok <= ROP`), **Aman**.
   * Tombol **Restok** cepat langsung membuka form `Barang Masuk` dengan barang terpilih.
7. **Laporan & Riwayat Penjualan (`HistoryScreen`)**:
   * Rekap omset & jumlah transaksi hari ini, filter `Semua` / `Hari Ini`, dan **Ekspor CSV** (web).

---

## 🚀 Cara Menjalankan Aplikasi

```powershell
cd "d:\Library Data\Downloads\aplikasiku\pocketpos"
npx.cmd expo start --web
```
*(Untuk HP Android/iOS via Expo Go, jalankan `npx.cmd expo start` lalu scan QR code.)*

---

## 📂 Struktur Proyek

```text
pocketpos/
├── App.js
├── assets/products/               # 26 foto produk lokal (offline-first, ~543 KB)
├── docs/                          # Laporan & dataset SUS
└── src/
    ├── components/                # CartItemCard, ErrorBoundary, Header, ProductCard, ProductVisual
    ├── context/                   # AuthContext, CartContext, ProductContext, TransactionContext
    ├── navigation/AppNavigator.js # Routing berbasis peran + safe-area insets
    ├── screens/                   # Login, Pos, Cart, Products, Restock, StockIn, AddEditProduct, Receipt, History
    └── utils/                     # constants, dialog, formatters, inventoryMath, productImages, storage
```
