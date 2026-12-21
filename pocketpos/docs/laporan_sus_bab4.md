# Evaluasi Kegunaan (System Usability Scale / SUS) – AQUA RASYA

> **Catatan Transparansi Akademik & Kesesuaian Kode**
> 1. **Status Data:** Seluruh skor `R1`–`R12` pada dokumen ini adalah **data simulasi/sintetis** (*task-based walkthrough*), bukan hasil penyebaran kuesioner kepada responden manusia nyata. Ganti data mentah dengan hasil kuesioner empiris sebelum pengumpulan laporan/skripsi resmi.
> 2. **Kesesuaian dengan Kode Saat Ini:** Pada workspace proyek `pocketpos`, nama toko masih tertulis **"Toko Berkah Kelontong"** (belum *"AQUA RASYA"*) dan modul perhitungan otomatis **Reorder Point (ROP)** belum diimplementasikan (saat ini hanya terdapat penanda statis `stock <= 5`).

---

## Daftar 10 Pernyataan Baku SUS (Bahasa Indonesia)

| Kode | Pernyataan SUS | Polaritas | Aturan Kontribusi |
| :--- | :--- | :--- | :--- |
| **Q1** | Saya rasa saya akan sering menggunakan sistem ini. | Positif | `Skor − 1` |
| **Q2** | Saya merasa sistem ini terlalu rumit padahal seharusnya bisa lebih sederhana. | Negatif | `5 − Skor` |
| **Q3** | Saya merasa sistem ini mudah digunakan. | Positif | `Skor − 1` |
| **Q4** | Saya merasa membutuhkan bantuan teknisi/orang lain untuk dapat menggunakan sistem ini. | Negatif | `5 − Skor` |
| **Q5** | Saya merasa berbagai fungsi/fitur dalam sistem ini terintegrasi dengan baik. | Positif | `Skor − 1` |
| **Q6** | Saya merasa terlalu banyak ketidakkonsistenan dalam sistem ini. | Negatif | `5 − Skor` |
| **Q7** | Saya membayangkan sebagian besar orang akan sangat cepat belajar menggunakan sistem ini. | Positif | `Skor − 1` |
| **Q8** | Saya merasa sistem ini sangat merepotkan/canggung untuk digunakan. | Negatif | `5 − Skor` |
| **Q9** | Saya merasa sangat percaya diri saat menggunakan sistem ini. | Positif | `Skor − 1` |
| **Q10** | Saya perlu mempelajari banyak hal terlebih dahulu sebelum dapat menggunakan sistem ini. | Negatif | `5 − Skor` |

---

## 1. Ringkasan Profil Responden & Skenario Uji (Simulasi)

* **T1 – Katalog Barang:** Mencari barang & memfilter kategori.
* **T2 – Transaksi/Kasir:** Menambahkan barang ke keranjang, mengatur kuantitas, toggle PPN 10%, menghitung kembalian, dan menyimpan/menyalin struk.
* **T3 – Pemantauan & Kelola Stok:** Mengidentifikasi barang stok rendah, mengubah harga/stok, serta menambah/menghapus barang.
* **T4 – Prioritas Restok / ROP & Laporan:** Mengevaluasi barang prioritas restok (*Reorder Point*) dan memeriksa rekap omset harian/riwayat transaksi.

| Kode | Peran Pengguna | Literasi Digital | T1 (Katalog) | T2 (Kasir) | T3 (Stok) | T4 (ROP & Laporan) |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **R1** | Pemilik Toko | Tinggi | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |
| **R2** | Pemilik Toko | Sedang | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |
| **R3** | Pemilik Toko | Rendah | Berhasil | Berhasil (dengan bantuan) | Berhasil (dengan bantuan) | Gagal Sebagian (bingung ROP) |
| **R4** | Pemilik Toko | Sedang | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |
| **R5** | Admin/Pengelola Stok | Tinggi | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |
| **R6** | Admin/Pengelola Stok | Sedang | Berhasil | Berhasil | Berhasil (dengan catatan) | Gagal Sebagian (filter stok minim) |
| **R7** | Admin/Pengelola Stok | Sedang | Berhasil | Berhasil | Berhasil (dengan bantuan) | Gagal Sebagian (bingung ROP) |
| **R8** | Admin/Pengelola Stok | Rendah | Berhasil | Berhasil (dengan bantuan) | Gagal Sebagian (cari stok <= 5) | Gagal Sebagian (bingung ROP) |
| **R9** | Kasir | Tinggi | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |
| **R10** | Kasir | Sedang | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |
| **R11** | Kasir | Rendah | Berhasil | Berhasil (dengan bantuan) | Berhasil (dengan bantuan) | Berhasil (dengan catatan) |
| **R12** | Kasir | Sedang | Berhasil | Berhasil | Berhasil | Berhasil (dengan catatan) |

---

## 2. Tabel Data Mentah Kuesioner SUS (Skala Likert 1–5)

| Responden | Peran | Literasi | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **R1** | Pemilik Toko | Tinggi | 4 | 2 | 4 | 1 | 3 | 2 | 4 | 2 | 4 | 2 |
| **R2** | Pemilik Toko | Sedang | 4 | 2 | 4 | 2 | 3 | 2 | 4 | 2 | 4 | 2 |
| **R3** | Pemilik Toko | Rendah | 4 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| **R4** | Pemilik Toko | Sedang | 5 | 2 | 4 | 2 | 3 | 2 | 4 | 2 | 4 | 2 |
| **R5** | Admin/Pengelola Stok | Tinggi | 4 | 2 | 4 | 1 | 3 | 2 | 5 | 2 | 4 | 2 |
| **R6** | Admin/Pengelola Stok | Sedang | 4 | 2 | 4 | 2 | 2 | 2 | 4 | 3 | 3 | 2 |
| **R7** | Admin/Pengelola Stok | Sedang | 3 | 3 | 3 | 2 | 3 | 2 | 4 | 3 | 3 | 3 |
| **R8** | Admin/Pengelola Stok | Rendah | 4 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 3 |
| **R9** | Kasir | Tinggi | 5 | 1 | 5 | 1 | 4 | 1 | 5 | 2 | 5 | 1 |
| **R10** | Kasir | Sedang | 5 | 2 | 4 | 2 | 4 | 2 | 4 | 2 | 4 | 2 |
| **R11** | Kasir | Rendah | 4 | 2 | 4 | 3 | 3 | 2 | 3 | 3 | 3 | 3 |
| **R12** | Kasir | Sedang | 4 | 2 | 4 | 2 | 3 | 2 | 4 | 2 | 4 | 2 |
| **Rata-rata Mentah** | — | — | **4,17** | **2,17** | **3,83** | **2,00** | **3,00** | **2,08** | **3,92** | **2,42** | **3,67** | **2,25** |

---

## 3. Tabel Perhitungan Skor SUS

| Responden | Peran | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | Jumlah Kontribusi | Skor SUS (0–100) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **R1** | Pemilik Toko | 3 | 3 | 3 | 4 | 2 | 3 | 3 | 3 | 3 | 3 | 30 | **75,0** |
| **R2** | Pemilik Toko | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 29 | **72,5** |
| **R3** | Pemilik Toko | 3 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 21 | **52,5** |
| **R4** | Pemilik Toko | 4 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 30 | **75,0** |
| **R5** | Admin/Pengelola Stok | 3 | 3 | 3 | 4 | 2 | 3 | 4 | 3 | 3 | 3 | 31 | **77,5** |
| **R6** | Admin/Pengelola Stok | 3 | 3 | 3 | 3 | 1 | 3 | 3 | 2 | 2 | 3 | 26 | **65,0** |
| **R7** | Admin/Pengelola Stok | 2 | 2 | 2 | 3 | 2 | 3 | 3 | 2 | 2 | 2 | 23 | **57,5** |
| **R8** | Admin/Pengelola Stok | 3 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 20 | **50,0** |
| **R9** | Kasir | 4 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 38 | **95,0** |
| **R10** | Kasir | 4 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 31 | **77,5** |
| **R11** | Kasir | 3 | 3 | 3 | 2 | 2 | 3 | 2 | 2 | 2 | 2 | 24 | **60,0** |
| **R12** | Kasir | 3 | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 29 | **72,5** |
| **Rata-rata Kontribusi (0–4)** | — | **3,17** | **2,83** | **2,83** | **3,00** | **2,00** | **2,92** | **2,92** | **2,58** | **2,67** | **2,75** | **27,67** | **69,17** |

### Statistik Deskriptif Keseluruhan (N = 12)
* **Rata-rata (*Mean*):** `69,17`
* **Minimum:** `50,00` (R8)
* **Maksimum:** `95,00` (R9)
* **Standar Deviasi Sampel (n − 1):** `12,72`

### Rata-rata per Peran Pengguna
* **Kasir (n = 4):** `76,25` (rentang `60,0–95,0`)
* **Pemilik Toko (n = 4):** `68,75` (rentang `52,5–75,0`)
* **Admin/Pengelola Stok (n = 4):** `62,50` (rentang `50,0–77,5`)

---

## 4. Interpretasi Kategori SUS (Bangor, Kortum, & Miller, 2009)

* **Acceptability Ranges:** **Marginal** (*High Marginal*, rentang `62,5–70,0`; terpaut `0,83` poin dari *Acceptable* `>= 70`).
* **Grade Scale:** **D** pada skala tradisional Bangor (`60–69 = D`), atau **C** pada *Curved Grading Scale* Sauro–Lewis (2016) (`65,0–71,0 = C`).
* **Adjective Rating:** **OK** (mendekati **Good** di ambang `~71,4–72,75`).

---

## 5. Analisis per Item & Temuan Teknis (3 Kontribusi Terendah)

1. **Q5 – Integrasi Antarfungsi (`2,00 / 4,00`):** Belum ada modul perhitungan prioritas restok / *Reorder Point* (ROP) otomatis (hanya penanda statis `stock <= 5`) dan belum ada pemisahan peran akun (*Pemilik*, *Admin Stok*, *Kasir*).
2. **Q8 – Kerepotan Saat Digunakan (`2,58 / 4,00`):** Belum tersedia filter cepat **Stok Menipis / Perlu Restok** di halaman manajemen barang, laporan baru mencakup ringkasan *Hari Ini* tanpa filter tanggal/ekspor CSV, serta belum ada tombol cetak langsung (`window.print()`) pada browser web.
3. **Q9 – Percaya Diri Saat Menggunakan (`2,67 / 4,00`):** Satuan kemasan (`product.unit`) belum tampil pada baris keranjang (`CartItemCard.js`), dan tombol destruktif (hapus riwayat / reset data) masih dapat diakses tanpa pembatasan peran.

Item kontribusi tertinggi adalah **Q1 (`3,17`)** dan **Q4 (`3,00`)**, menunjukkan aplikasi dinilai relevan untuk operasional toko dan umumnya dapat digunakan tanpa bantuan teknisi khusus.

---

## 6. Draf Narasi Hasil & Pembahasan (Bab IV)

Berdasarkan hasil simulasi evaluasi kegunaan (*usability evaluation*) berbasis skenario tugas menggunakan metode *System Usability Scale* (SUS) terhadap 12 responden yang mewakili tiga profil pengguna—Pemilik Toko (n = 4), Admin/Pengelola Stok (n = 4), dan Kasir (n = 4)—aplikasi manajemen toko sembako "AQUA RASYA" memperoleh nilai rata-rata skor SUS sebesar **69,17** dengan skor minimum **50,00**, maksimum **95,00**, dan standar deviasi sampel sebesar **12,72**. Mengacu pada kerangka interpretasi Bangor, Kortum, dan Miller (2009), capaian tersebut berada pada rentang penerimaan **Marginal** (*High Marginal*), kategori huruf **D** pada skala tradisional (atau **C** pada *Curved Grading Scale* Sauro–Lewis), serta peringkat kata sifat **OK** yang sedikit melampaui tolok ukur rata-rata SUS industri (68,0) dan hanya terpaut 0,83 poin dari ambang *Acceptable* (70,0).

Ditinjau berdasarkan peran pengguna, kelompok **Kasir** menunjukkan tingkat penerimaan tertinggi dengan rata-rata **76,25** (*Acceptable* / *Good*), disusul **Pemilik Toko** sebesar **68,75** (*High Marginal*), dan **Admin/Pengelola Stok** sebagai kelompok terendah sebesar **62,50**. Perbedaan ini mencerminkan kesiapan alur inti aplikasi: pencarian katalog dan transaksi pembayaran di layar kasir telah berjalan ringkas dan responsif, sementara kebutuhan pengelolaan stok tingkat lanjut masih terbatas. Analisis per butir pernyataan memperkuat temuan tersebut dengan mengidentifikasi tiga skor kontribusi terendah, yaitu **Q5 (2,00)** terkait integrasi fitur, **Q8 (2,58)** terkait kepraktisan penggunaan, dan **Q9 (2,67)** terkait rasa percaya diri pengguna. Kesenjangan utama terletak pada belum tersedianya modul perhitungan prioritas restok berbasis *Reorder Point* (ROP) secara otomatis—saat ini sistem hanya memakai ambang stok statis (`<= 5`)—ketiadaan filter cepat barang stok menipis, tidak adanya tampilan satuan kemasan (*unit*) pada kartu keranjang, serta belum adanya pembatasan hak akses antarperan.

Untuk meningkatkan skor SUS ke kategori **Acceptable** (`>= 70`) dan peringkat **Good** hingga **Excellent**, beberapa perbaikan prioritas direkomendasikan pada iterasi pengembangan berikutnya. Pertama, mengintegrasikan perhitungan *Reorder Point* (ROP) menggunakan parameter rata-rata penjualan harian (*average daily demand*), waktu tunggu pemasok (*lead time*), dan stok pengaman (*safety stock*), lengkap dengan tab filter **"Perlu Restok"** di halaman manajemen stok. Kedua, menampilkan label satuan barang secara eksplisit (mis. `Dus`, `Botol`, `Galon`, `Kg`) pada seluruh tahap katalog, keranjang, dan struk guna meminimalkan kesalahan transaksi eceran maupun grosir. Ketiga, menerapkan autentikasi sederhana berbasis peran (*Pemilik*, *Admin Stok*, *Kasir*) untuk melindungi fitur penghapusan/reset data, sekaligus melengkapi modul laporan dengan filter rentang tanggal, ekspor CSV/Excel, dan fitur cetak struk langsung pada browser. Selain itu, penyelarasan identitas nama toko pada antarmuka dan struk menjadi **"AQUA RASYA"** perlu dilakukan sebelum pengujian lapangan.
