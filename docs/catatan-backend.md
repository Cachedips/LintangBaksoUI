# Catatan Implementasi Backend

**Bakso Lintang – Smart Purchasing & Business Intelligence**

## 1. Status Dokumen

Dokumen ini adalah **tambahan** dan berlaku bersama dokumen yang sudah dipakai tim. Dokumen ini tidak mengubah bentuk request maupun response.

| Dokumen | Status |
|---|---|
| Gambar ERD (13 tabel) | Dibekukan, tidak diubah |
| API Contract (markdown) v1.1.0 | Dibekukan, tidak diubah |
| JSON Contract v1.1.0 | Dibekukan, tidak diubah |
| Catatan Implementasi Backend (dokumen ini) | Berlaku sebagai tambahan |

**Aturan jika dokumen berbeda:** JSON Contract menjadi acuan bentuk data karena paling lengkap. Field yang hanya ada di JSON Contract bersifat **opsional** bagi Frontend.

## 2. Keputusan Implementasi

| No | Topik | Keputusan | Status |
|---|---|---|---|
| B1 | Role | Batasi `profiles.role` hanya ke nilai `owner` dan `kitchen_staff` (CHECK constraint atau enum). `cron_scheduler` bukan role pengguna, hanya divalidasi lewat `CRON_SECRET`. | Final |
| B2 | `forceRerun` | `forecast_runs` tidak punya `target_date`. Kunci pencegah duplikasi memakai `menu_forecasts.target_date` dan `purchase_lists.purchase_date`. Jika `forceRerun = true`, hapus hasil tanggal itu lalu isi ulang dalam satu transaksi. Jika `false` dan hasil sudah ada, proses dilewati. | **Menunggu persetujuan tim** |
| B3 | `isStockFallbackZero` | Tidak disimpan di database. Dihitung saat runtime: `true` jika tidak ada baris `daily_inventory_inputs` untuk bahan dan tanggal terkait. Pada kondisi itu `remaining_stock` dianggap 0. | Final |
| B4 | Fallback trends | Jika AI atau sumber tren gagal, kembalikan data tersimpan terbaru dari `market_trends` dan `executive_summaries` dengan `meta.isFallback = true` dan `meta.fallbackReason` terisi. Data yang lebih dari 24 jam tetap ditampilkan dengan alasan fallback. | **Menunggu persetujuan tim** |
| B5 | Cold start forecasting | Jika riwayat penjualan kurang dari 28 hari, model otomatis diganti ke Moving Average 7-Hari. `modelUsed` dan `forecast_runs.model_used` diisi nama model yang benar-benar dipakai. | Final |
| B6 | `meta.isFallback` saat cold start | Usulan: `isFallback` ikut `true` dengan `fallbackReason` berisi alasan pergantian model. | **Menunggu persetujuan tim** |
| B7 | Kolom `market_trends` | Backend mengisi `kind` mengikuti `type`, dan `item` sama dengan `name`. Keduanya tidak diekspos. `type` berisi `commodity` atau `food_trend` dan dipakai untuk memisahkan `commodities` dari `foodTrends`. | Final |
| B8 | Kolom `executive_summaries` | `headline` dan `content` diekspos sesuai contract. `summary_date` diisi tanggal proses, `summary_text` diisi ringkasan singkat dari `content`, `run_id` diisi id proses forecasting. Tiga kolom terakhir tidak diekspos. | Final |
| B9 | Kolom `upload_batches` | Saat upload, Backend mengisi `file_hash`, `validation_status`, `validation_message`, `total_rows`, `error_rows`. `file_hash` yang sudah ada dibalas **409 CONFLICT**. Format rusak atau menu tidak ditemukan dibalas **422 VALIDATION_ERROR**. | Final |
| B10 | `reportDate` upload | Hanya dipakai untuk validasi. `sale_date` pada `daily_sales` diambil dari isi file. | Final |
| B11 | `run_id` pada cron | `purchase_lists.run_id` dan `executive_summaries.run_id` selalu diisi dengan `id` dari `forecast_runs` yang dibuat pada proses cron yang sama. | Final |
| B12 | Filter status shopping | Query `status`: `pending` memfilter `purchase_list_items.is_bought = false`, `purchased` memfilter `is_bought = true`, `all` tanpa filter. `purchase_lists.status` hanya dipakai internal. | Final |
| B13 | ID bigint | `market_trends.id` dan `executive_summaries.id` bertipe bigint dan tidak diekspos lewat API. Semua ID yang diekspos adalah UUID. | Final |
| B14 | Pemetaan `date` forecasting | Field `date` di response bersumber dari `menu_forecasts.target_date`. | Final |
| B15 | Master data | Tidak ada endpoint untuk `menus`, `ingredients`, `recipe_items`, dan riwayat `upload_batches`. Data master diisi lewat seed atau Supabase langsung. | Final |
| B16 | Paginasi `/api/sales` | Respons saat ini tidak memuat total data. Jika Frontend butuh, tambahkan `meta.total`, `meta.page`, `meta.limit` sebagai field opsional. | **Menunggu persetujuan tim** |
| B17 | Jumlah relasi | Header ERD menulis 14 relasi, sedangkan 13 relasi yang bisa ditelusuri dari gambar. Backend memeriksa foreign key di Supabase, lalu mencatat hasilnya di bagian 4. | Perlu dicek |

## 3. Detail Teknis

### 3.1 Urutan proses cron (`POST /api/cron/daily-processing`)

1. Validasi header `Authorization: Bearer <CRON_SECRET>`. Jika salah, balas 401.
2. Jika `forceRerun = false` dan hasil untuk `targetDate` sudah ada, lewati proses (B2).
3. Baca `daily_sales` dan `daily_inventory_inputs`.
4. Pilih model forecasting sesuai panjang riwayat (B5), lalu simpan ke `forecast_runs` dan `menu_forecasts`.
5. Hitung kebutuhan memakai `recipe_items`:
   - `gross_requirement = predicted_quantity × quantity_per_portion`
   - `net_requirement = gross_requirement − remaining_stock`
   - Jika `net_requirement` kurang dari 0, `purchase_quantity = 0`.
6. Simpan ke `purchase_lists` dan `purchase_list_items` dengan `run_id` (B11).
7. Ambil tren pasar dan kuliner, simpan ke `market_trends` (B7).
8. Buat ringkasan eksekutif, simpan ke `executive_summaries` dengan `run_id` (B8).
9. Kembalikan status tiap tahap dan `fallbacksTriggered`.

### 3.2 Perhitungan `status` inventory

| Kondisi | Status |
|---|---|
| Stok = 0 | `habis` |
| Stok < `min_stock_gram` | `menipis` |
| Stok >= `min_stock_gram` | `aman` |

`currentStock` diambil dari baris `daily_inventory_inputs` terbaru untuk bahan tersebut. Tidak ada kolom `current_stock` di `ingredients`.

### 3.3 Hak akses

| Endpoint | owner | kitchen_staff | cron_scheduler |
|---|---|---|---|
| `/api/auth/login` | publik | publik | – |
| `/api/auth/logout` | ya | ya | – |
| `/api/sales`, `/api/sales/upload` | ya | tidak (403) | – |
| `/api/inventory` (GET, POST) | ya | ya | – |
| `/api/forecasting`, `/api/trends` | ya | tidak (403) | – |
| `/api/shopping`, `/api/shopping/[id]` | ya | ya | – |
| `/api/cron/daily-processing` | – | – | ya |

### 3.4 Kode error yang konsisten

`UNAUTHORIZED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` (409), `VALIDATION_ERROR` (400/422), `INTERNAL_ERROR` (500).

## 4. Pemeriksaan Database (B17)

| Pemeriksaan | Hasil |
|---|---|
| Jumlah foreign key aktual di Supabase | _diisi Backend_ |
| Ada relasi di luar 13 relasi pada dokumentasi ERD | _diisi Backend_ |
| Tindakan jika ada selisih | _diisi Backend_ |

## 5. Hal yang Tidak Dilakukan

- Tidak menambah tabel atau kolom di luar ERD.
- Tidak mengganti nama field atau tipe data pada contract.
- Tidak menambah endpoint di luar 12 endpoint pada contract.
- Tidak menyimpan hasil perhitungan runtime (`status`, `isStockFallbackZero`, `processedRows`) sebagai kolom.

## 6. Cron, Jadwal, dan Integrasi Hasil AI

Tim AI dan Data Science hanya menyerahkan **hasil** dalam format yang sudah ditetapkan ERD dan contract. Backend yang menjadwalkan, menjalankan, dan menyimpan hasilnya. Frontend hanya menampilkan.

### 6.1 Keputusan Cron dan Penjadwalan

| No | Topik | Keputusan | Status |
|---|---|---|---|
| B18 | Jadwal cron | Jam dan frekuensi ditetapkan Backend di konfigurasi pemicu, bukan di database. Usulan: sekali sehari, setelah Staf Dapur biasanya selesai input stok. Isi jam: _diisi tim_. | **Menunggu persetujuan tim** |
| B19 | Zona waktu | Tulis zona waktu jadwal secara eksplisit (WIB atau UTC). Timestamp pada contract memakai UTC (`Z`), jadi konversi ke tanggal lokal harus konsisten saat menentukan `targetDate`. | **Menunggu persetujuan tim** |
| B20 | Pemicu cron | Pemicu eksternal memanggil `POST /api/cron/daily-processing` dengan header `Authorization: Bearer <CRON_SECRET>`. Pilihan pemicu: GitHub Actions, `pg_cron`, atau layanan cron eksternal. Pilihan akhir: _diisi tim_. | **Menunggu persetujuan tim** |
| B21 | Metode HTTP pemicu | Endpoint cron hanya `POST`. Pemicu harus bisa mengirim `POST`. Cek dulu apakah Vercel Cron cocok, karena kemungkinan ia memanggil lewat `GET`. Menambah handler `GET` berarti mengubah contract, jadi tidak dilakukan tanpa kesepakatan. | **Menunggu persetujuan tim** |
| B22 | Pengaturan jadwal oleh pengguna | Tidak ada. Tidak ada endpoint maupun tabel penyimpan jadwal, dan ERD serta contract dibekukan. Jadwal hanya diubah Backend lewat konfigurasi pemicu. | Final |
| B23 | `GET /api/trends?refresh=true` | Hanya `owner`. Memanggil AI, menyimpan hasil ke `market_trends` dan `executive_summaries`, lalu mengembalikan data terbaru. Dibatasi, usulan satu kali per jam. Jika melewati batas atau AI gagal, kembalikan data tersimpan terbaru dengan `meta.isFallback = true` dan `fallbackReason` menjelaskan alasannya. Tidak membuat kode error baru. | **Menunggu persetujuan tim** |
| B24 | Pencegahan data ganda (perluasan B2) | Saat `forceRerun = true`, ganti juga data `market_trends` (kunci `trend_date`) dan `executive_summaries` (kunci `summary_date`) untuk tanggal itu, dalam transaksi yang sama. Saat `false` dan hasil sudah ada, lewati. | **Menunggu persetujuan tim** |
| B25 | Batas waktu eksekusi | Atur batas durasi route sesuai platform hosting. Jika satu tahap gagal, tahap lain tetap dicoba, dan status tiap tahap dikembalikan di response (`success` atau `failed`) beserta `fallbacksTriggered`. | **Menunggu persetujuan tim** |
| B26 | Data terlambat | Cron tetap berjalan walau data belum lengkap. Stok belum diinput: `remaining_stock = 0` dan `isStockFallbackZero = true`. Penjualan hari terakhir belum diunggah: forecasting memakai data terakhir yang tersedia. | Final |
| B27 | Tempat forecasting dijalankan | Prophet dan SARIMA berbasis Python, sedangkan API berjalan di Next.js. Pilihan: (a) layanan Python terpisah yang dipanggil cron, atau (b) Data Science mengisi hasil langsung ke `forecast_runs` dan `menu_forecasts`. Pilihan akhir: _diisi tim_. | **Menunggu persetujuan tim** |
| B28 | Pemantauan | Jika cron gagal pada salah satu tahap, Backend mencatat ke log aplikasi dan memberi peringatan ke tim. Tidak dibuat tabel log (sesuai contract). | Final |

### 6.2 Serah Terima Hasil AI dan Data Science

Hasil harus mengikuti kolom ERD berikut. Tidak ada kolom baru.

| Tabel | Kolom yang Harus Terisi | Aturan Isi | Penyedia Hasil |
|---|---|---|---|
| `forecast_runs` | `history_start_date`, `horizon_days`, `model_used`, `status`, `generated_at` | `horizon_days` = 7. `model_used` berisi nama model yang benar-benar dipakai (`Prophet`, `SARIMA`, atau `Moving Average 7-Hari`) | Data Science, disimpan Backend |
| `menu_forecasts` | `run_id`, `menu_id`, `target_date`, `predicted_quantity`, `lower_bound`, `upper_bound`, `estimated_revenue` | Satu baris per menu per hari. `lower_bound` ≤ `predicted_quantity` ≤ `upper_bound`. `menu_id` harus ada di `menus` | Data Science, disimpan Backend |
| `market_trends` | `kind`, `type`, `item`, `name`, `trend_date`, `region`, `price`, `change_pct`, `source`, `payload` | `type` bernilai `commodity` atau `food_trend`. Komoditas mengisi `price`, `change_pct`, `region`, `source`. Tren makanan mengisi `payload` (`description`, `recommendation`, `demandFactor` opsional) | AI Engineer, disimpan Backend |
| `executive_summaries` | `run_id`, `summary_date`, `headline`, `content`, `summary_text`, `action_items`, `payload` | `action_items` berupa array teks (jsonb). `run_id` mengacu ke proses forecasting yang sama | AI Engineer, disimpan Backend |

### 6.3 Aturan Validasi Hasil Sebelum Disimpan

| No | Aturan | Jika dilanggar |
|---|---|---|
| V1 | `menu_id` pada prediksi harus ada di `menus` | Baris dilewati, tahap forecasting ditandai gagal |
| V2 | Nilai prediksi dan batas tidak boleh negatif | Baris ditolak |
| V3 | `type` pada `market_trends` hanya `commodity` atau `food_trend` | Baris ditolak |
| V4 | Respons AI yang bukan JSON valid atau kosong | Pakai fallback (B4), `fallbacksTriggered` memuat nama tahap |
| V5 | `action_items` harus array | Simpan array kosong dan catat peringatan |