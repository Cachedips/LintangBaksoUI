# Rencana dan Target Pengujian

**Bakso Lintang – Smart Purchasing & Business Intelligence**

## 1. Tujuan

Memastikan implementasi sesuai dengan ERD, API Contract, JSON Contract, serta Catatan Implementasi Backend dan Frontend, **tanpa mengubah salah satu dokumen tersebut**.

Cara mengisi kolom **Status**: tulis `Lulus`, `Gagal`, atau `Belum`. Kolom **Catatan** diisi jika gagal atau ada temuan.

## 2. Lapisan Pengujian

| No | Lapisan | Yang Diuji | Penanggung Jawab | Target Lulus |
|---|---|---|---|---|
| 1 | Database | 13 tabel, PK, FK, UK, tipe data sesuai ERD | Backend | 100% tabel dan kolom sesuai gambar ERD |
| 2 | Kontrak API | Bentuk request dan response sesuai JSON Contract | Backend, Frontend | 12 endpoint cocok dengan contoh contract |
| 3 | Hak akses (RBAC) | `owner`, `kitchen_staff`, dan cron | Backend | Semua akses terlarang dibalas 401 atau 403 |
| 4 | Logika bisnis | BOM, kebutuhan bersih, status stok, forecasting | Backend, Data Science | Hasil sama dengan hitungan manual |
| 5 | Fallback | Stok kosong, AI gagal, cold start, CSV rusak | Backend, AI Engineer | Semua kebijakan fallback terpenuhi |
| 6 | Integrasi FE–BE | Halaman memakai API asli, bukan mock | Frontend | Semua halaman tampil tanpa error |
| 7 | Penerimaan (UAT) | Alur nyata Owner dan Staf Dapur | Seluruh tim | Alur utama selesai tanpa bantuan developer |

## 3. Prasyarat Sebelum Pengujian

| No | Prasyarat | Status | Catatan |
|---|---|---|---|
| P1 | 13 tabel sudah dibuat di Supabase | Belum | |
| P2 | Data master (menu, bahan baku, resep) sudah di-seed | Belum | |
| P3 | Akun uji untuk `owner` dan `kitchen_staff` sudah ada | Belum | |
| P4 | `CRON_SECRET` sudah diatur | Belum | |
| P5 | Empat keputusan "Menunggu persetujuan tim" sudah diputuskan (B2, B4, B6, B16) | Belum | |
| P6 | Data penjualan contoh tersedia (minimal 28 hari untuk uji model, dan data pendek untuk uji cold start) | Belum | |

## 4. Pengujian Database

| No | Uji | Cara | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|---|
| D1 | Jumlah tabel | Cek di Supabase | 13 tabel dengan nama sesuai ERD | Belum | |
| D2 | Foreign key | Isi `menu_id` yang tidak ada di `daily_sales` | Ditolak database | Belum | |
| D3 | Unique key `menus.code` | Isi kode yang sama dua kali | Ditolak database | Belum | |
| D4 | Unique key `upload_batches.file_hash` | Isi hash yang sama dua kali | Ditolak database | Belum | |
| D5 | PK komposit `recipe_items` | Isi pasangan `menu_id` + `ingredient_id` yang sama | Ditolak database | Belum | |
| D6 | Tipe `id` | Cek tipe kolom | uuid, kecuali `market_trends` dan `executive_summaries` bigint | Belum | |
| D7 | Role | Isi `profiles.role` dengan nilai selain `owner` dan `kitchen_staff` | Ditolak database | Belum | |
| D8 | Jumlah relasi | Hitung FK aktual di Supabase | Cocok dengan 13 relasi, atau selisih dicatat di Catatan Backend bagian 4 | Belum | |

## 5. Pengujian Endpoint

| No | Endpoint | Kasus | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|---|
| E1 | `POST /api/auth/login` | Email dan password benar | 200, data user berisi `id`, `name`, `email`, `phone`, `avatarUrl`, `role`, `createdAt` | Belum | |
| E2 | `POST /api/auth/login` | Password salah | 401 `UNAUTHORIZED` | Belum | |
| E3 | `POST /api/auth/logout` | Sudah login | 200, sesi berakhir | Belum | |
| E4 | `GET /api/sales` | Filter tanggal dan kategori | Data sesuai filter, `summary` cocok dengan isi `sales` | Belum | |
| E5 | `GET /api/sales` | Login sebagai `kitchen_staff` | 403 `FORBIDDEN` | Belum | |
| E6 | `POST /api/sales/upload` | File CSV valid | 201, `processedRows = totalRows − errorRows` | Belum | |
| E7 | `POST /api/sales/upload` | File XLSX valid | 201 | Belum | |
| E8 | `POST /api/sales/upload` | File yang sama diunggah dua kali | 409 `CONFLICT` | Belum | |
| E9 | `POST /api/sales/upload` | File rusak atau menu tidak ada di master | 422 `VALIDATION_ERROR` dengan detail baris | Belum | |
| E10 | `POST /api/sales/upload` | File lebih dari 5 MB | Ditolak | Belum | |
| E11 | `GET /api/inventory` | Stok 0 | Status `habis` | Belum | |
| E12 | `GET /api/inventory` | Stok di bawah `min_stock_gram` | Status `menipis` | Belum | |
| E13 | `GET /api/inventory` | Stok di atas atau sama dengan minimum | Status `aman` | Belum | |
| E14 | `GET /api/inventory` | Dua input stok untuk satu bahan | `currentStock` memakai input terbaru | Belum | |
| E15 | `POST /api/inventory` | Input beberapa bahan | 201, `totalItemsUpdated` benar, `input_by` terisi user login | Belum | |
| E16 | `GET /api/forecasting` | Data lengkap | 7 hari, `lowerBound` ≤ `predictedQuantity` ≤ `upperBound` | Belum | |
| E17 | `GET /api/trends` | Data normal | `commodities` dan `foodTrends` terpisah, ada `executiveSummary` | Belum | |
| E18 | `GET /api/shopping` | `status=all` | Semua item tampil | Belum | |
| E19 | `GET /api/shopping` | `status=pending` | Hanya item dengan `is_bought = false` | Belum | |
| E20 | `GET /api/shopping` | `status=purchased` | Hanya item dengan `is_bought = true` | Belum | |
| E21 | `GET /api/shopping/[id]` | ID valid | 200 dengan `bomCalculationDetails` | Belum | |
| E22 | `GET /api/shopping/[id]` | ID tidak ada | 404 `NOT_FOUND` | Belum | |
| E23 | `PATCH /api/shopping/[id]` | Kirim `isPurchased` true lalu false | `is_bought` berubah, tidak ada kolom lain yang berubah | Belum | |
| E24 | `POST /api/cron/daily-processing` | Tanpa atau dengan `CRON_SECRET` salah | 401 `UNAUTHORIZED` | Belum | |
| E25 | `POST /api/cron/daily-processing` | Dijalankan normal | Semua tabel terisi, `run_id` sama di `purchase_lists` dan `executive_summaries` | Belum | |

## 6. Pengujian Logika Bisnis

| No | Uji | Input | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|---|
| L1 | Kebutuhan kotor | Prediksi 70 porsi × 110 gram | 7.700 gram | Belum | |
| L2 | Kebutuhan bersih | Kebutuhan 16.300, stok 3.500 | 12.800 | Belum | |
| L3 | Stok melebihi kebutuhan | Kebutuhan 1.000, stok 3.000 | `purchase_quantity = 0` | Belum | |
| L4 | Pembulatan ke satuan beli | 12.800 gram, satuan beli kg | 13 kg | Belum | |
| L5 | Subtotal | 13 kg × `estimated_price` | Cocok dengan `estimatedSubtotal` | Belum | |
| L6 | Total biaya | Jumlah semua subtotal | Cocok dengan `totalEstimatedCost` | Belum | |
| L7 | Penjumlahan kebutuhan lintas menu | Satu bahan dipakai dua menu | `gross_requirement` = jumlah kebutuhan kedua menu | Belum | |

## 7. Pengujian Fallback

| No | Skenario | Cara Memicu | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|---|
| F1 | Stok belum diinput | Hapus input stok untuk tanggal itu | `remaining_stock = 0`, `isStockFallbackZero = true` | Belum | |
| F2 | AI atau API tren gagal | Matikan atau salahkan API key | Data tersimpan terbaru, `meta.isFallback = true`, `fallbackReason` terisi | Belum | |
| F3 | Riwayat kurang dari 28 hari | Pakai data penjualan pendek | Model Moving Average 7-Hari, `modelUsed` sama dengan `forecast_runs.model_used` | Belum | |
| F4 | `forceRerun = false` dua kali | Jalankan cron dua kali untuk tanggal sama | Tidak ada data ganda | Belum | |
| F5 | `forceRerun = true` | Jalankan ulang untuk tanggal yang sudah ada | Data tanggal itu diganti, jumlah baris tidak bertambah | Belum | |
| F6 | CSV rusak | Unggah CSV dengan baris tidak valid | 422 dengan detail baris error | Belum | |

## 8. Pengujian Hak Akses

| No | Pengguna | Uji | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|---|
| H1 | Belum login | Panggil endpoint selain login | 401 | Belum | |
| H2 | `kitchen_staff` | `/sales`, `/sales/upload`, `/forecasting`, `/trends` | 403 | Belum | |
| H3 | `kitchen_staff` | `/inventory`, `/shopping` | 200 | Belum | |
| H4 | `owner` | Semua endpoint pengguna | 200 | Belum | |
| H5 | Cron | Endpoint selain `/cron/daily-processing` | Ditolak | Belum | |

## 9. Pengujian Integrasi Frontend–Backend

| No | Uji | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|
| I1 | Halaman memakai API asli, bukan `lib/mock-data.ts` | Semua halaman yang diuji tampil tanpa error | Belum | |
| I2 | Field opsional tidak ada (`isFallback`, `isStockFallbackZero`, `demandFactor`) | Halaman tidak error | Belum | |
| I3 | `meta.isFallback = true` | Label fallback tampil | Belum | |
| I4 | `isStockFallbackZero = true` | Peringatan stok asumsi tampil | Belum | |
| I5 | Respons 401 | Diarahkan ke halaman login | Belum | |
| I6 | Respons 403 | Diarahkan ke halaman tanpa akses | Belum | |
| I7 | Respons 409 dan 422 saat upload | Pesan error tampil jelas | Belum | |
| I8 | Menu untuk `kitchen_staff` | Hanya Inventory dan Shopping List | Belum | |

## 10. Pengujian Penerimaan (UAT)

| No | Alur | Pelaku | Selesai Jika | Status | Catatan |
|---|---|---|---|---|---|
| U1 | Login, unggah laporan APOS, lihat penjualan | Owner | Data muncul dan jumlahnya cocok dengan laporan | Belum | |
| U2 | Input stok fisik harian | Staf Dapur | Status stok di Inventory berubah | Belum | |
| U3 | Jalankan proses harian, lihat forecasting dan shopping list | Owner | Daftar belanja masuk akal terhadap stok dan prediksi | Belum | |
| U4 | Centang item yang sudah dibeli | Staf Dapur | Status tersimpan dan tampil di Owner | Belum | |
| U5 | Lihat trends dan ringkasan eksekutif | Owner | Ringkasan dan action items tampil | Belum | |

## 11. Kriteria Selesai

- [ ] Semua uji database, endpoint, dan hak akses lulus.
- [ ] Hasil perhitungan bisnis sama dengan hitungan manual.
- [ ] Semua skenario fallback terbukti berjalan.
- [ ] Tidak ada perubahan pada ERD, API Contract, atau JSON Contract selama pengujian.
- [ ] Empat keputusan "Menunggu persetujuan tim" sudah diputuskan sebelum pengujian dimulai.
- [ ] Frontend tidak lagi memakai `lib/mock-data.ts` pada halaman yang diuji.
- [ ] Semua temuan berstatus `Gagal` sudah diperbaiki di implementasi, bukan dengan mengubah dokumen beku.

## 12. Penanganan Temuan

| Jenis Temuan | Tindakan |
|---|---|
| Implementasi tidak sesuai dokumen | Perbaiki implementasi |
| Dokumen beku ambigu atau saling berbeda | Putuskan lewat Catatan Implementasi, jangan ubah dokumen beku |
| Perlu field baru | Tambahkan sebagai field opsional setelah disepakati tim, dan jangan mengubah field yang sudah ada |
| Perlu tabel atau kolom baru | Tidak dilakukan; cari solusi lewat struktur ERD yang ada |

## 13. Pengujian Cron, Jadwal, dan Integrasi Hasil AI

| No | Uji | Cara | Hasil yang Diharapkan | Status | Catatan |
|---|---|---|---|---|---|
| C1 | Pemicu terjadwal | Tunggu jam jadwal atau picu manual dari pemicu | Endpoint terpanggil dengan metode `POST` dan `CRON_SECRET` benar | Belum | |
| C2 | Zona waktu jadwal | Bandingkan jam jalan dengan jadwal yang ditetapkan | Cron berjalan sesuai zona waktu yang dicatat | Belum | |
| C3 | `targetDate` dari pemicu | Jalankan sekitar pergantian hari | `targetDate` sesuai tanggal lokal yang dimaksud | Belum | |
| C4 | Data penjualan atau stok terlambat | Jalankan cron sebelum stok diinput | Cron tetap selesai, `isStockFallbackZero = true` | Belum | |
| C5 | Respons tiap tahap | Jalankan cron normal | Response memuat status tiap tahap dan `fallbacksTriggered` | Belum | |
| C6 | Satu tahap gagal | Salahkan API key AI saja | Tahap lain tetap berhasil, tahap AI memakai fallback | Belum | |
| C7 | Cron gagal | Matikan koneksi database sebentar | Ada log dan peringatan ke tim | Belum | |
| C8 | `forceRerun` pada tren dan ringkasan | Jalankan dua kali dengan `forceRerun = true` | Tidak ada baris ganda di `market_trends` dan `executive_summaries` untuk tanggal itu | Belum | |
| C9 | Refresh tren oleh owner | Panggil `GET /api/trends?refresh=true` | Data tren diperbarui dan tersimpan | Belum | |
| C10 | Refresh tren oleh `kitchen_staff` | Panggil dengan akun `kitchen_staff` | 403 `FORBIDDEN` | Belum | |
| C11 | Refresh melewati batas | Panggil dua kali berturut-turut | Respons kedua memakai data tersimpan dengan `meta.isFallback = true` | Belum | |
| C12 | Validasi hasil AI | Kirim hasil dengan `menu_id` tidak ada, nilai negatif, atau `type` salah | Baris ditolak atau dilewati sesuai aturan V1 sampai V5 | Belum | |
| C13 | Kolom hasil terisi | Cek `forecast_runs`, `menu_forecasts`, `market_trends`, `executive_summaries` setelah cron | Semua kolom pada tabel serah terima terisi | Belum | |
| C14 | Frontend: waktu pembaruan | Buka Forecasting dan Trends | "Terakhir diperbarui" tampil dan sesuai `generatedAt` | Belum | |
| C15 | Frontend: tombol refresh | Klik sebagai owner | Loading tampil, lalu data baru atau label fallback tampil | Belum | |
| C16 | Frontend: data belum tersedia | Buka halaman sebelum cron pertama berjalan | Keterangan "Data belum tersedia" tampil, bukan angka 0 | Belum | |