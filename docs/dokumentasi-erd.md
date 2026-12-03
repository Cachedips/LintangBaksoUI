# Dokumentasi Entity Relationship Diagram (ERD)

**Bakso Lintang Smart Stock & Business Intelligence**

## 1. Deskripsi ERD

Entity Relationship Diagram (ERD) adalah rancangan struktur database yang menggambarkan entitas, atribut, dan hubungan antarentitas dalam sistem. Pada proyek ini, ERD menjadi acuan perancangan database Supabase PostgreSQL yang mendukung proses berikut:

1. Pengelolaan akun dan hak akses pengguna.
2. Pengunggahan dan penyimpanan laporan penjualan dari APOS beserta hasil validasinya.
3. Pengelolaan data menu dan bahan baku.
4. Pengelolaan resep atau Bill of Materials (BOM).
5. Pencatatan stok fisik harian bahan baku.
6. Penyimpanan proses dan hasil forecasting penjualan.
7. Penyimpanan rekomendasi daftar pembelian bahan baku.
8. Penyimpanan informasi harga komoditas dan tren makanan.
9. Penyimpanan Executive AI Summary.

ERD final terdiri dari **13 tabel** yang dikelompokkan ke dalam 7 kelompok data. ERD menjadi acuan Backend dalam membangun database dan REST API yang digunakan Frontend.

## 2. Tujuan ERD

- Menentukan tabel dan atribut yang digunakan dalam sistem.
- Menentukan primary key, foreign key, dan unique key.
- Mengatur hubungan antarentitas beserta kardinalitasnya.
- Menghindari duplikasi data.
- Mendukung pengolahan data penjualan, stok, forecasting, dan AI.
- Mempermudah integrasi data antara Frontend dan Backend.

## 3. Pembagian Kelompok Data

| No | Kelompok | Tabel | Fungsi |
|---|---|---|---|
| 01 | Input & penjualan | `profiles`, `upload_batches`, `daily_sales` | Pengguna, riwayat upload APOS, dan penjualan harian per menu |
| 02 | Menu & bahan | `menus`, `recipe_items`, `ingredients` | Master menu, resep/BOM, dan master bahan baku |
| 03 | Peramalan | `forecast_runs`, `menu_forecasts` | Proses dan hasil prediksi penjualan |
| 04 | Pengadaan | `purchase_lists`, `purchase_list_items` | Daftar pembelian dan detail kebutuhan bahan |
| 05 | Intelijen pasar | `market_trends` | Harga komoditas dan tren makanan |
| 06 | Stok harian | `daily_inventory_inputs` | Input stok fisik harian |
| 07 | Ringkasan eksekutif | `executive_summaries` | Ringkasan kondisi bisnis dari AI |

## 4. Dokumentasi Struktur Tabel

Keterangan key: **PK** = Primary Key, **FK** = Foreign Key, **UK** = Unique Key.

### 4.1 Tabel `profiles`

**Fungsi:** Menyimpan profil dan role pengguna yang mengakses aplikasi. Tabel ini menjadi referensi pengguna pada tabel `upload_batches` dan `daily_inventory_inputs`.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik profil pengguna |
| `full_name` | – | text | Nama lengkap pengguna |
| `email` | – | text | Alamat email |
| `phone` | – | text | Nomor telepon |
| `avatar_url` | – | text | Alamat gambar profil |
| `role` | – | text | Hak akses pengguna |
| `created_at` | – | timestamptz | Waktu profil dibuat |

**Relasi:**

- `profiles` 1 – 0..N `upload_batches` (melalui `uploaded_by`).
- `profiles` 1 – 0..N `daily_inventory_inputs` (melalui `input_by`).

**Catatan:** Autentikasi dan password dikelola Supabase Auth, tidak ada kolom password di `profiles`.

### 4.2 Tabel `upload_batches`

**Fungsi:** Mencatat setiap proses unggah laporan penjualan APOS beserta hasil validasi file. Menjadi identitas batch bagi data pada `daily_sales`.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik batch upload |
| `uploaded_by` | FK | uuid | Pengguna yang mengunggah (`profiles.id`) |
| `file_name` | – | text | Nama file yang diunggah |
| `file_hash` | UK | text | Hash file untuk mencegah upload ganda |
| `format` | – | text | Format file laporan |
| `validation_status` | – | text | Status hasil validasi |
| `validation_message` | – | text | Pesan hasil validasi |
| `total_rows` | – | integer | Jumlah baris data dalam file |
| `error_rows` | – | integer | Jumlah baris yang error |
| `uploaded_at` | – | timestamptz | Waktu file diunggah |

**Relasi:**

- `profiles` 1 – 0..N `upload_batches` (`uploaded_by`).
- `upload_batches` 1 – 0..N `daily_sales` (`upload_id`).

### 4.3 Tabel `daily_sales`

**Fungsi:** Menyimpan data penjualan harian berdasarkan menu yang berasal dari laporan APOS yang sudah diproses. Menjadi data historis untuk forecasting.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik data penjualan |
| `upload_id` | FK | uuid | Batch upload sumber data (`upload_batches.id`) |
| `menu_id` | FK | uuid | Menu yang terjual (`menus.id`) |
| `sale_date` | – | date | Tanggal penjualan |
| `quantity` | – | integer | Jumlah menu terjual |
| `revenue` | – | numeric | Nilai pendapatan |
| `created_at` | – | timestamptz | Waktu data disimpan |

**Relasi:**

- `upload_batches` 1 – 0..N `daily_sales` (`upload_id`).
- `menus` 1 – 0..N `daily_sales` (`menu_id`).

**Catatan:** ERD mencatat penjualan harian per menu, bukan tabel transaksi dan detail transaksi yang terpisah.

### 4.4 Tabel `menus`

**Fungsi:** Master data menu yang dijual. Menjadi referensi penjualan, resep/BOM, dan hasil forecasting.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik menu |
| `code` | UK | text | Kode menu (unik) |
| `name` | – | text | Nama menu |
| `category` | – | text | Kategori menu |
| `price` | – | numeric | Harga jual menu |
| `is_active` | – | boolean | Status menu aktif atau tidak |

**Relasi:**

- `menus` 1 – 0..N `daily_sales` (`menu_id`).
- `menus` 1 – 0..N `recipe_items` (`menu_id`).
- `menus` 1 – 0..N `menu_forecasts` (`menu_id`).

### 4.5 Tabel `ingredients`

**Fungsi:** Master data bahan baku, termasuk satuan dasar, satuan pembelian, faktor konversi, estimasi harga, dan batas minimum stok.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik bahan baku |
| `name` | – | text | Nama bahan baku |
| `category` | – | text | Kategori bahan baku |
| `base_unit` | – | text | Satuan dasar |
| `purchase_unit` | – | text | Satuan pembelian |
| `conversion_factor` | – | numeric | Faktor konversi antar satuan |
| `grams_per_unit` | – | numeric | Berat (gram) per satuan |
| `estimated_price` | – | numeric | Estimasi harga bahan |
| `min_stock_gram` | – | numeric | Batas minimum stok dalam gram |

**Relasi:**

- `ingredients` 1 – 0..N `recipe_items` (`ingredient_id`).
- `ingredients` 1 – 0..N `daily_inventory_inputs` (`ingredient_id`).
- `ingredients` 1 – 0..N `purchase_list_items` (`ingredient_id`).

### 4.6 Tabel `recipe_items`

**Fungsi:** Menyimpan resep atau Bill of Materials (BOM), yaitu jumlah bahan baku yang dibutuhkan untuk satu porsi setiap menu.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `menu_id` | PK, FK | uuid | Menu (`menus.id`) |
| `ingredient_id` | PK, FK | uuid | Bahan baku (`ingredients.id`) |
| `quantity_per_portion` | – | numeric | Jumlah bahan per porsi |
| `unit` | – | text | Satuan jumlah bahan |

**Relasi:**

- `menus` 1 – 0..N `recipe_items` (`menu_id`).
- `ingredients` 1 – 0..N `recipe_items` (`ingredient_id`).

**Catatan:** Primary key tabel ini bersifat **komposit** (`menu_id` + `ingredient_id`), sehingga tidak ada kolom `id` tunggal. Kombinasi menu dan bahan tidak boleh ganda.

### 4.7 Tabel `daily_inventory_inputs`

**Fungsi:** Menyimpan stok fisik bahan baku yang dicatat Staf Dapur setiap hari, sebagai dasar perhitungan kebutuhan bersih.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik pencatatan stok |
| `ingredient_id` | FK | uuid | Bahan baku (`ingredients.id`) |
| `input_by` | FK | uuid | Pengguna yang menginput (`profiles.id`) |
| `stock_date` | – | date | Tanggal pencatatan stok |
| `physical_stock` | – | numeric | Jumlah stok fisik |
| `notes` | – | text | Catatan tambahan |
| `created_at` | – | timestamptz | Waktu data dicatat |

**Relasi:**

- `ingredients` 1 – 0..N `daily_inventory_inputs` (`ingredient_id`).
- `profiles` 1 – 0..N `daily_inventory_inputs` (`input_by`).

### 4.8 Tabel `forecast_runs`

**Fungsi:** Mencatat setiap proses forecasting yang dijalankan, termasuk periode data historis, horizon prediksi, dan model yang digunakan. Menjadi induk bagi hasil prediksi, daftar pembelian, dan ringkasan eksekutif dari proses yang sama.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik proses forecasting |
| `history_start_date` | – | date | Tanggal awal data historis yang dipakai |
| `horizon_days` | – | integer | Jumlah hari horizon prediksi |
| `model_used` | – | text | Model forecasting yang digunakan |
| `status` | – | text | Status proses forecasting |
| `generated_at` | – | timestamptz | Waktu proses dihasilkan |

**Relasi:**

- `forecast_runs` 1 – 0..N `menu_forecasts` (`run_id`).
- `forecast_runs` 1 – 0..N `purchase_lists` (`run_id`).
- `forecast_runs` 1 – 0..1 `executive_summaries` (`run_id`).

### 4.9 Tabel `menu_forecasts`

**Fungsi:** Menyimpan hasil prediksi penjualan per menu per tanggal target dari satu proses forecasting.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik hasil prediksi |
| `run_id` | FK | uuid | Proses forecasting (`forecast_runs.id`) |
| `menu_id` | FK | uuid | Menu yang diprediksi (`menus.id`) |
| `target_date` | – | date | Tanggal yang diprediksi |
| `predicted_quantity` | – | numeric | Prediksi jumlah penjualan |
| `lower_bound` | – | numeric | Batas bawah prediksi |
| `upper_bound` | – | numeric | Batas atas prediksi |
| `estimated_revenue` | – | numeric | Estimasi pendapatan |

**Relasi:**

- `forecast_runs` 1 – 0..N `menu_forecasts` (`run_id`).
- `menus` 1 – 0..N `menu_forecasts` (`menu_id`).

**Catatan:** `forecast_runs` mencatat prosesnya, sedangkan `menu_forecasts` menyimpan hasil prediksinya (H+1 sampai H+7 sesuai `horizon_days`).

### 4.10 Tabel `purchase_lists`

**Fungsi:** Menyimpan informasi utama daftar pembelian bahan baku yang dihasilkan dari perhitungan kebutuhan berdasarkan satu proses forecasting.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik daftar pembelian |
| `run_id` | FK | uuid | Proses forecasting sumber (`forecast_runs.id`) |
| `purchase_date` | – | date | Tanggal pembelian |
| `total_cost` | – | numeric | Total estimasi biaya pembelian |
| `status` | – | text | Status daftar pembelian |
| `created_at` | – | timestamptz | Waktu daftar dibuat |

**Relasi:**

- `forecast_runs` 1 – 0..N `purchase_lists` (`run_id`).
- `purchase_lists` 1 – 0..N `purchase_list_items` (`list_id`).

### 4.11 Tabel `purchase_list_items`

**Fungsi:** Menyimpan detail kebutuhan dan rekomendasi pembelian setiap bahan baku dalam satu daftar pembelian.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | uuid | Identitas unik detail pembelian |
| `list_id` | FK | uuid | Daftar pembelian (`purchase_lists.id`) |
| `ingredient_id` | FK | uuid | Bahan baku (`ingredients.id`) |
| `gross_requirement` | – | numeric | Total kebutuhan bahan (BOM) |
| `remaining_stock` | – | numeric | Stok tersisa |
| `net_requirement` | – | numeric | Kebutuhan bersih |
| `purchase_quantity` | – | numeric | Rekomendasi jumlah pembelian |
| `purchase_unit` | – | text | Satuan pembelian |
| `estimated_subtotal` | – | numeric | Estimasi subtotal biaya |
| `is_bought` | – | boolean | Penanda sudah dibeli atau belum |

**Relasi:**

- `purchase_lists` 1 – 0..N `purchase_list_items` (`list_id`).
- `ingredients` 1 – 0..N `purchase_list_items` (`ingredient_id`).

### 4.12 Tabel `market_trends`

**Fungsi:** Menyimpan informasi harga komoditas dan tren makanan hasil pencarian informasi eksternal atau pengolahan AI dalam satu tabel.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | bigint | Identitas unik informasi |
| `kind` | – | text | Jenis informasi |
| `type` | – | text | Kategori atau tipe informasi |
| `item` | – | text | Item atau objek informasi |
| `name` | – | text | Nama informasi |
| `trend_date` | – | date | Tanggal informasi |
| `region` | – | text | Wilayah informasi |
| `price` | – | numeric | Nilai harga (jika tersedia) |
| `change_pct` | – | numeric | Persentase perubahan (jika tersedia) |
| `source` | – | text | Sumber informasi |
| `payload` | – | jsonb | Data tambahan terstruktur |
| `created_at` | – | timestamptz | Waktu data disimpan |

**Relasi:** Tabel ini tidak memiliki foreign key pada ERD. Datanya menjadi bahan analisis untuk Executive AI Summary.

**Catatan:** ERD menggunakan satu tabel `market_trends`, sehingga tidak dipisah menjadi `commodity_prices` dan `food_trends`.

### 4.13 Tabel `executive_summaries`

**Fungsi:** Menyimpan ringkasan kondisi bisnis hasil proses AI untuk Owner, yang terhubung ke satu proses forecasting.

| Kolom | Key | Tipe Data | Fungsi |
|---|---|---|---|
| `id` | PK | bigint | Identitas unik ringkasan |
| `run_id` | FK | uuid | Proses forecasting terkait (`forecast_runs.id`) |
| `summary_date` | – | date | Tanggal ringkasan |
| `headline` | – | text | Judul ringkasan |
| `content` | – | text | Isi ringkasan |
| `summary_text` | – | text | Teks ringkasan singkat |
| `action_items` | – | jsonb | Daftar tindakan yang direkomendasikan |
| `payload` | – | jsonb | Data tambahan terstruktur |
| `created_at` | – | timestamptz | Waktu data disimpan |

**Relasi:**

- `forecast_runs` 1 – 0..1 `executive_summaries` (`run_id`).

## 5. Dokumentasi Relasi Antar Tabel

Seluruh relasi di bawah ini mengikuti garis relasi pada ERD final. Notasi: **1** = tepat satu, **0..N** = nol atau banyak.

| No | Relasi | Foreign Key | Kardinalitas | Penjelasan |
|---|---|---|---|---|
| 1 | `profiles` → `upload_batches` | `uploaded_by` | 1 : 0..N | Satu pengguna dapat melakukan banyak upload |
| 2 | `profiles` → `daily_inventory_inputs` | `input_by` | 1 : 0..N | Satu pengguna dapat menginput banyak catatan stok |
| 3 | `upload_batches` → `daily_sales` | `upload_id` | 1 : 0..N | Satu batch upload menghasilkan banyak data penjualan harian |
| 4 | `menus` → `daily_sales` | `menu_id` | 1 : 0..N | Satu menu muncul pada banyak catatan penjualan |
| 5 | `menus` → `recipe_items` | `menu_id` | 1 : 0..N | Satu menu memiliki beberapa komposisi bahan baku |
| 6 | `ingredients` → `recipe_items` | `ingredient_id` | 1 : 0..N | Satu bahan baku dipakai oleh beberapa menu |
| 7 | `ingredients` → `daily_inventory_inputs` | `ingredient_id` | 1 : 0..N | Satu bahan baku memiliki banyak catatan stok |
| 8 | `ingredients` → `purchase_list_items` | `ingredient_id` | 1 : 0..N | Satu bahan baku dapat muncul di banyak daftar pembelian |
| 9 | `menus` → `menu_forecasts` | `menu_id` | 1 : 0..N | Satu menu memiliki banyak hasil prediksi |
| 10 | `forecast_runs` → `menu_forecasts` | `run_id` | 1 : 0..N | Satu proses forecasting menghasilkan banyak prediksi menu |
| 11 | `forecast_runs` → `purchase_lists` | `run_id` | 1 : 0..N | Satu proses forecasting menjadi dasar daftar pembelian |
| 12 | `purchase_lists` → `purchase_list_items` | `list_id` | 1 : 0..N | Satu daftar pembelian memiliki banyak detail bahan baku |
| 13 | `forecast_runs` → `executive_summaries` | `run_id` | 1 : 0..1 | Satu proses forecasting menghasilkan satu ringkasan eksekutif |

**Tabel tanpa foreign key keluar:** `profiles`, `menus`, `ingredients`, `forecast_runs`, dan `market_trends` adalah tabel induk/mandiri. Tabel `recipe_items` memakai kunci komposit dari dua foreign key.

## 6. Alur Hubungan Data dalam Sistem

### Tahap 1 — Pengguna dan Input Data

1. Pengguna login melalui Supabase Auth; profil dan role dikelola di `profiles`.
2. Owner/Admin/Kasir mengunggah laporan penjualan APOS.
3. Proses upload dan hasil validasi (status, pesan, jumlah baris, baris error, hash file) dicatat di `upload_batches` beserta pengunggahnya.
4. Data penjualan yang lolos validasi disimpan di `daily_sales`, terhubung ke `upload_batches` dan `menus`.
5. Staf Dapur memasukkan stok fisik bahan baku ke `daily_inventory_inputs`, tercatat bersama pengguna yang menginput.

### Tahap 2 — Pengelolaan Master Menu dan Bahan Baku

1. Daftar menu diambil dari `menus`.
2. Master bahan baku diambil dari `ingredients`.
3. Komposisi resep diambil dari `recipe_items`.
4. Ketiganya menjadi dasar perhitungan kebutuhan bahan baku.

### Tahap 3 — Pengolahan Forecasting

1. Backend mengambil data historis dari `daily_sales`.
2. Data Science memproses data dan menghasilkan prediksi sesuai horizon.
3. Informasi proses (tanggal awal histori, horizon, model, status) disimpan di `forecast_runs`.
4. Prediksi setiap menu per tanggal target (beserta batas bawah, batas atas, dan estimasi pendapatan) disimpan di `menu_forecasts` dengan `run_id`.

### Tahap 4 — Perhitungan Kebutuhan Bahan Baku

1. Sistem mengambil hasil prediksi dari `menu_forecasts`.
2. Sistem mengambil komposisi resep dari `recipe_items`.
3. Sistem menghitung total kebutuhan bahan baku (`gross_requirement`).
4. Sistem mengambil stok fisik dari `daily_inventory_inputs` (`remaining_stock`).
5. Sistem menghitung kebutuhan bersih (`net_requirement`).
6. Hasil disimpan di `purchase_lists` (terhubung ke `forecast_runs` lewat `run_id`, dengan `total_cost` dan `status`) dan `purchase_list_items` (dengan `purchase_quantity`, `purchase_unit`, `estimated_subtotal`, `is_bought`).

Rumus utama:

**Total Kebutuhan BOM = Jumlah Prediksi Menu × Kebutuhan Bahan Baku per Porsi**

**Kebutuhan Bersih = Total Kebutuhan BOM − Stok Tersisa**

Jika kebutuhan bersih kurang dari nol, rekomendasi jumlah pembelian ditetapkan menjadi nol.

### Tahap 5 — Pengolahan AI

1. AI Engineer menjalankan pencarian harga komoditas dan tren makanan.
2. Hasil diperiksa dan divalidasi.
3. Informasi yang diperlukan disimpan di `market_trends`.
4. AI Summary Aggregator menghasilkan ringkasan kondisi bisnis berdasarkan penjualan, forecasting, pembelian, dan `market_trends`.
5. Ringkasan disimpan di `executive_summaries` dan dihubungkan ke proses forecasting terkait melalui `run_id`.

### Tahap 6 — Output ke Frontend

1. Frontend mengirim request melalui REST API.
2. Backend memvalidasi request dan mengambil data dari Supabase.
3. Backend mengirim response JSON ke Frontend.
4. Dashboard menampilkan ringkasan bisnis; halaman Forecasting, Inventory, Shopping List, dan Trends menampilkan data masing-masing.

## 7. Output Setiap Tabel

| Tabel | Output Sistem | Pengguna |
|---|---|---|
| `profiles` | Informasi profil dan role | Owner/Admin/Kasir dan Staf Dapur |
| `upload_batches` | Riwayat upload dan hasil validasi | Owner/Admin/Kasir |
| `daily_sales` | Data historis penjualan harian | Owner dan proses internal |
| `menus` | Daftar menu | Owner dan proses internal |
| `ingredients` | Master bahan baku | Owner dan Staf Dapur |
| `recipe_items` | Komposisi bahan baku per menu | Proses internal |
| `daily_inventory_inputs` | Catatan stok fisik harian | Staf Dapur dan proses internal |
| `forecast_runs` | Riwayat proses forecasting | Proses internal dan Owner |
| `menu_forecasts` | Prediksi penjualan per menu | Owner |
| `purchase_lists` | Daftar pembelian, status, dan total biaya | Owner |
| `purchase_list_items` | Detail rekomendasi pembelian | Owner dan Staf Dapur |
| `market_trends` | Harga komoditas dan tren makanan | Owner |
| `executive_summaries` | Ringkasan kondisi bisnis dan action items | Owner |

## 8. Hubungan ERD dengan Frontend, Backend, Data Science, dan AI

### 8.1 Frontend

Frontend tidak mengakses tabel secara langsung; seluruh data diambil melalui REST API.

| Halaman/Fitur | Data yang Digunakan |
|---|---|
| Login dan Profil | `profiles` dan Supabase Auth |
| Upload Center | `upload_batches` dan `daily_sales` |
| Dashboard | `daily_sales`, `menu_forecasts`, `purchase_lists`, `executive_summaries` |
| Inventory | `ingredients` dan `daily_inventory_inputs` |
| Forecasting | `forecast_runs` dan `menu_forecasts` |
| Shopping List | `purchase_lists` dan `purchase_list_items` |
| Trends | `market_trends` |

### 8.2 Backend

- Menghubungkan aplikasi dengan Supabase dan menjalankan query.
- Memvalidasi request, mengelola autentikasi dan otorisasi.
- Mengelola upload APOS dan menyimpan penjualan harian.
- Mengelola master menu, bahan baku, dan resep/BOM.
- Menyimpan input stok harian.
- Menyimpan proses dan hasil forecasting.
- Menghitung kebutuhan bahan baku dan mengelola rekomendasi pembelian.
- Menyimpan hasil pengolahan AI.
- Mengirim response JSON ke Frontend.

### 8.3 Data Science

Menggunakan `daily_sales`, `menus`, `recipe_items`, dan stok untuk preprocessing data, forecasting penjualan, evaluasi akurasi model, dan mendukung perhitungan kebutuhan bahan baku.

### 8.4 AI Engineer

Mengambil harga komoditas, mengidentifikasi tren makanan, memvalidasi informasi eksternal, dan menghasilkan Executive AI Summary.

## 9. Hal yang Harus Diperiksa pada Implementasi Database

- [ ] Seluruh 13 tabel tersedia di Supabase PostgreSQL dengan nama sesuai ERD.
- [ ] Setiap tabel memiliki primary key; `recipe_items` memakai PK komposit (`menu_id`, `ingredient_id`).
- [ ] Tipe `id`: uuid untuk semua tabel, kecuali `market_trends` dan `executive_summaries` yang bigint.
- [ ] Unique key tersedia pada `menus.code` dan `upload_batches.file_hash`.
- [ ] Seluruh foreign key pada Bagian 5 sudah diterapkan dan mengarah ke tabel dan kolom yang benar.
- [ ] `profiles.id` terhubung dengan Supabase Auth.
- [ ] `upload_batches` menyimpan hasil validasi (`validation_status`, `validation_message`, `total_rows`, `error_rows`).
- [ ] Data upload dapat dihubungkan ke penjualan, dan penjualan ke master menu.
- [ ] Data stok dapat dihubungkan ke bahan baku dan pengguna penginput.
- [ ] `forecast_runs` dan `menu_forecasts` dapat menyimpan prediksi H+1 sampai H+7.
- [ ] `purchase_lists` terhubung ke `forecast_runs`, dan `purchase_list_items` menyimpan kebutuhan kotor, stok tersisa, kebutuhan bersih, jumlah beli, dan status `is_bought`.
- [ ] `market_trends` dapat menyimpan harga dan tren dalam satu tabel.
- [ ] `executive_summaries` terhubung ke `forecast_runs` dan dapat disimpan serta diambil kembali.
- [ ] Hak akses sesuai dua kelompok pengguna: Owner/Admin/Kasir dan Staf Dapur.
- [ ] Struktur database konsisten dengan API Contract dan JSON Contract.

## 10. Output Akhir Dokumentasi ERD

1. **Daftar tabel:** 13 tabel yang digunakan dalam sistem.
2. **Struktur tabel:** nama kolom, tipe data, PK, FK, dan UK sesuai ERD.
3. **Fungsi tabel:** tujuan setiap tabel.
4. **Relasi tabel:** hubungan antarentitas beserta kardinalitasnya.
5. **Alur data:** dari upload penjualan hingga dashboard.
6. **Output sistem:** informasi yang dihasilkan tiap tabel.
7. **Acuan implementasi:** panduan Backend membangun database dan REST API.
8. **Acuan integrasi:** pedoman Frontend menggunakan response API.

**Catatan akhir:** Dokumentasi ini diselaraskan dengan ERD final Bakso Lintang. Nama tabel, atribut, tipe data, key, dan relasi mengikuti ERD sumber serta struktur aktual Supabase PostgreSQL. Dokumentasi ini tidak menjadi alasan menambahkan tabel atau kolom baru yang tidak ada di ERD; jika suatu kebutuhan sudah ditangani tabel yang tersedia, gunakan struktur tersebut.