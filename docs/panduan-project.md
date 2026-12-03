# Bakso Lintang Smart Stock & Business Intelligence

## 1. Deskripsi Proyek

**Bakso Lintang Smart Stock & Business Intelligence** merupakan aplikasi berbasis web yang dikembangkan untuk membantu UMKM kuliner dalam mengoptimalkan perencanaan kebutuhan bahan baku dan pengambilan keputusan bisnis berdasarkan data.

Proyek ini memanfaatkan data historis transaksi penjualan dari aplikasi kasir APOS, perhitungan kebutuhan bahan baku berdasarkan resep atau *Bill of Materials* (BOM), teknologi *Time-Series Forecasting*, serta AI untuk menganalisis tren harga bahan pokok dan tren kuliner.

Sistem dirancang menggunakan pendekatan **Zero-Integration**, yaitu pengguna mengunggah laporan penjualan APOS dalam format CSV/XLSX tanpa melakukan integrasi API langsung atau modifikasi terhadap sistem kasir APOS.

### 1.1 Permasalahan

Beberapa permasalahan yang menjadi dasar pengembangan aplikasi:

1. Perhitungan kebutuhan bahan baku harian masih dilakukan secara manual.
2. Terdapat risiko kelebihan atau kekurangan pembelian bahan baku.
3. Data transaksi penjualan dari aplikasi kasir APOS belum dimanfaatkan secara optimal.
4. Pemantauan tren kuliner dan harga bahan pokok belum dilakukan secara rutin.
5. Pemilik UMKM membutuhkan informasi penjualan dan rekomendasi bisnis yang lebih mudah dipahami.

### 1.2 Solusi

Mengembangkan aplikasi web yang mengolah data historis penjualan, sisa stok fisik, dan matriks resep untuk menghasilkan prediksi penjualan serta rekomendasi kebutuhan pembelian bahan baku.

Selain itu, sistem memanfaatkan Gemini AI dengan Search Grounding untuk memperoleh informasi tren harga komoditas dan tren kuliner. Hasil analisis tersebut dirangkum menjadi Executive AI Summary yang ditampilkan pada dashboard Owner.

## 2. Target Pengguna dan Hak Akses

Aplikasi memiliki dua kelompok pengguna utama.

| Role Pengguna | Role Teknis | Tanggung Jawab |
|---|---|---|
| Owner | `owner` | Memantau omzet, grafik penjualan, hasil forecasting, tren harga bahan pokok, tren kuliner, dan ringkasan eksekutif AI. |
| Tim Dapur/Admin | `kitchen_staff` | Menginput sisa stok fisik bahan baku dan melihat rekomendasi daftar belanja harian. |

**Catatan:** Admin dan Kasir tidak dipisahkan menjadi role pengguna yang berbeda. Keduanya termasuk dalam kelompok pengelola operasional. Hak akses pengunggahan laporan APOS perlu disesuaikan dengan konfigurasi akses yang diterapkan pada aplikasi.

## 3. Fitur Utama Aplikasi

| Fitur | Deskripsi |
|---|---|
| Upload Center | Mengunggah laporan penjualan APOS dalam format CSV/XLSX. |
| CSV Validator | Memvalidasi format, struktur, dan isi file sebelum data disimpan. |
| Sales Dashboard | Menampilkan informasi omzet dan tren penjualan. |
| Sales Forecasting | Memprediksi jumlah porsi penjualan setiap menu untuk H+1 sampai H+7. |
| BOM Calculation | Menghitung kebutuhan bahan baku berdasarkan jumlah prediksi porsi dan takaran resep dalam satuan gram. |
| Inventory Input | Memasukkan sisa stok fisik bahan baku sebelum toko tutup. |
| Shopping Recommendation | Menghasilkan rekomendasi pembelian bahan baku setelah kebutuhan produksi dikurangi sisa stok. |
| Market Price Insights | Menampilkan informasi tren harga komoditas bahan pokok dari sumber publik melalui Gemini AI Search Grounding. |
| Food Trend Insights | Menampilkan informasi tren kuliner yang sedang berkembang. |
| Executive AI Summary | Menggabungkan hasil analisis penjualan, tren harga, dan tren kuliner menjadi ringkasan eksekutif untuk Owner. |

### 3.1 Fitur Berdasarkan Role

**Owner**

| Fitur | Fungsi |
|---|---|
| Executive Dashboard | Melihat ringkasan kondisi bisnis dan informasi utama. |
| Sales Summary | Melihat ringkasan omzet dan penjualan. |
| Sales Chart | Memantau grafik penjualan hingga tujuh hari. |
| Sales Forecasting | Melihat prediksi jumlah porsi penjualan per menu. |
| Market Trends | Melihat tren harga komoditas dan tren kuliner. |
| AI Executive Summary | Membaca ringkasan analisis dan rekomendasi bisnis. |
| Profile | Melihat dan mengelola informasi profil pengguna. |

**Tim Dapur/Admin**

| Fitur | Fungsi |
|---|---|
| Inventory Input | Menginput sisa stok fisik bahan baku sebelum toko tutup. |
| Stock Status | Melihat informasi stok bahan baku yang tersedia. |
| Shopping List | Melihat rekomendasi pembelian bahan baku untuk kebutuhan hari berikutnya. |
| Ingredient Detail | Melihat rincian kebutuhan dan kuantitas pembelian setiap bahan. |
| Profile | Melihat dan mengelola informasi profil pengguna. |

## 4. Teknologi yang Digunakan

| Teknologi | Fungsi | Bagian |
|---|---|---|
| Next.js | Framework utama untuk membangun aplikasi web dan Route Handler API. | Frontend & API |
| React | Membangun antarmuka aplikasi menggunakan komponen. | Frontend |
| TypeScript | Menambahkan sistem tipe data agar kode lebih terstruktur dan mengurangi kesalahan tipe. | Frontend & API |
| Tailwind CSS | Mengatur tampilan dan responsivitas antarmuka. | Frontend |
| shadcn/ui | Menyediakan komponen antarmuka yang dapat disesuaikan. | Frontend |
| Iconify | Menyediakan ikon untuk kebutuhan antarmuka. | Frontend |
| Supabase PostgreSQL | Menyimpan data pengguna, penjualan, bahan baku, stok, rekomendasi belanja, dan hasil analisis. | Database |
| Supabase Client | Menghubungkan aplikasi dengan layanan Supabase. | Integrasi |
| REST API | Menjadi penghubung pertukaran data antara antarmuka, database, dan layanan pemrosesan. | API |
| Gemini AI | Membantu analisis tren harga, tren kuliner, dan pembuatan ringkasan eksekutif. | AI Engineering |
| Python | Digunakan untuk pengembangan dan pemrosesan model forecasting. | Data Science |
| Prophet / SARIMA | Metode yang direncanakan untuk memprediksi penjualan berdasarkan data historis. | Data Science |
| Vercel | Menjadi platform deployment aplikasi web dan serverless API. | Deployment |
| Git & GitHub | Mengelola versi kode dan kolaborasi tim. | Development |

## 5. Arsitektur dan Alur Kerja Sistem

Aplikasi menghubungkan Next.js sebagai aplikasi web dan lapisan API, Supabase PostgreSQL sebagai penyimpanan data, serta engine Data Science dan AI Engineering untuk mengolah data.

### 5.1 Alur Penggunaan Utama

1. Owner/Kasir mengunggah laporan penjualan APOS dalam format CSV/XLSX.
2. Tim Dapur menginput sisa stok fisik bahan baku melalui HP sebelum toko tutup, sekitar pukul 22.00 WIB.
3. Sistem memvalidasi file CSV. Jika tidak valid, pengguna mendapatkan pesan kesalahan dan diminta mengunggah ulang.
4. Data penjualan dan sisa stok yang valid disimpan ke Supabase PostgreSQL.
5. Nightly Pipeline dijalankan secara otomatis sekitar pukul 22.30 WIB.
6. Engine Data Science memproses forecasting penjualan dan perhitungan kebutuhan bahan baku menggunakan BOM.
7. Engine AI Engineering mengambil informasi tren harga dan tren kuliner melalui Gemini AI Search Grounding.
8. Executive AI Summary Aggregator menggabungkan hasil analisis untuk menghasilkan ringkasan eksekutif.
9. Hasil pemrosesan disimpan ke database dan diakses melalui REST API.
10. Sekitar pukul 04.00 WIB, Tim Dapur membuka daftar belanja pasar melalui HP, sedangkan Owner melihat dashboard BI melalui laptop atau tablet.

### 5.2 Alur Pemrosesan Data

**A. Jalur Forecasting dan Perhitungan Bahan Baku**

1. Membaca data historis penjualan dari database.
2. Membersihkan dan mengolah data transaksi.
3. Memprediksi jumlah porsi penjualan setiap menu untuk H+1 sampai H+7.
4. Mengalikan hasil prediksi dengan matriks resep BOM dalam satuan gram.
5. Membaca data sisa stok fisik dari input harian.
6. Mengurangi kebutuhan bahan baku dengan sisa stok yang tersedia.
7. Mengonversi hasil kebutuhan bersih ke satuan pembelian pasar seperti Kg, Pack, atau Pcs.
8. Menyimpan hasil rekomendasi pembelian ke database.

Rumus dasar:

**Kebutuhan Bersih = Total Kebutuhan BOM − Sisa Stok Fisik**

Jika hasil perhitungan negatif, kebutuhan pembelian ditetapkan menjadi nol.

**B. Jalur AI Engineering**

1. Mengambil informasi harga komoditas bahan pokok melalui Gemini AI Search Grounding.
2. Mengambil informasi tren kuliner yang sedang berkembang.
3. Memvalidasi hasil respons AI agar sesuai dengan struktur JSON yang dibutuhkan.
4. Menyimpan informasi tren beserta sumber dan waktu pembaruannya.
5. Menggabungkan hasil analisis dengan informasi penjualan dan forecasting.
6. Menghasilkan Executive AI Summary sebanyak satu sampai dua paragraf untuk Owner.

Informasi tren berasal dari sumber publik dan tidak selalu tersedia secara real-time. Karena itu, informasi perlu menampilkan sumber serta waktu pembaruan.

### 5.3 Alur Tampilan Berdasarkan Role

| Pengguna | Perangkat Utama | Informasi yang Ditampilkan |
|---|---|---|
| Owner | Laptop/Tablet | Dashboard Executive BI, omzet, grafik penjualan, forecasting tujuh hari, tren harga, tren kuliner, dan Executive AI Summary. |
| Tim Dapur/Admin | HP | Form input sisa stok, status stok, daftar belanja pasar, dan detail kebutuhan bahan baku. |

## 6. Struktur Folder Proyek

Struktur berikut menggambarkan susunan folder dan file utama pada proyek.

```text
bakso-lintang/
│
├── app/
│   ├── (pages)/
│   │   ├── dashboard/
│   │   ├── forecasting/
│   │   ├── inventory/
│   │   ├── login/
│   │   ├── profile/
│   │   ├── sales/
│   │   ├── shopping/
│   │   │   └── [id]/
│   │   └── trends/
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── logout/
│   │   ├── cron/
│   │   │   └── daily-processing/
│   │   ├── forecasting/
│   │   ├── inventory/
│   │   ├── sales/
│   │   │   └── upload/
│   │   ├── shopping/
│   │   │   └── [id]/
│   │   └── trends/
│   │
│   ├── profil/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── dashboard/
│   ├── forecasting/
│   ├── inventory/
│   ├── layout/
│   ├── profile/
│   ├── sales/
│   ├── shared/
│   ├── shopping/
│   ├── trends/
│   └── ui/
│
├── hooks/
│   ├── use-mobile.ts
│   └── use-role.ts
│
├── lib/
│   ├── services/
│   ├── supabase/
│   ├── validations/
│   ├── constants.ts
│   ├── mock-data.ts
│   ├── types.ts
│   └── utils.ts
│
├── public/
│   ├── images/
│   ├── logo/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── .env.local
├── .gitignore
├── AGENTS.md
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── README.md
├── Project.md
├── struktur-project.txt
├── struktur-proyek.txt
└── tsconfig.json
```

## 7. Penjelasan Folder dan File

### 7.1 Folder `app/`

Folder utama Next.js App Router yang mengatur halaman aplikasi, layout, dan endpoint API.

| Folder/File | Fungsi | Bagian |
|---|---|---|
| `app/(pages)/` | Mengelompokkan halaman aplikasi berdasarkan fitur tanpa menambahkan segmen URL dari nama folder grup. | Frontend |
| `dashboard/page.tsx` | Halaman dashboard utama untuk menampilkan ringkasan bisnis. | Frontend |
| `forecasting/page.tsx` | Halaman informasi hasil prediksi penjualan. | Frontend |
| `inventory/page.tsx` | Halaman input dan pemantauan sisa stok. | Frontend |
| `login/page.tsx` | Halaman autentikasi pengguna. | Frontend |
| `profile/page.tsx` | Halaman profil pengguna. | Frontend |
| `sales/page.tsx` | Halaman riwayat dan pengelolaan data penjualan. | Frontend |
| `shopping/page.tsx` | Halaman daftar rekomendasi belanja. | Frontend |
| `shopping/[id]/page.tsx` | Halaman detail rekomendasi belanja berdasarkan ID. | Frontend |
| `trends/page.tsx` | Halaman informasi tren harga dan tren kuliner. | Frontend |
| `app/api/` | Mengelola endpoint API menggunakan Next.js Route Handler. | API |
| `api/auth/login/route.ts` | Menangani proses login. | API |
| `api/auth/logout/route.ts` | Menangani proses logout. | API |
| `api/cron/daily-processing/route.ts` | Endpoint untuk menjalankan proses harian otomatis. | API |
| `api/forecasting/route.ts` | Menangani permintaan data forecasting. | API |
| `api/inventory/route.ts` | Menangani data input dan pemantauan stok. | API |
| `api/sales/route.ts` | Menangani data penjualan. | API |
| `api/sales/upload/route.ts` | Menerima dan memproses file penjualan APOS. | API |
| `api/shopping/route.ts` | Menangani data rekomendasi belanja. | API |
| `api/shopping/[id]/route.ts` | Menangani detail rekomendasi belanja berdasarkan ID. | API |
| `api/trends/route.ts` | Menangani data tren harga dan tren kuliner. | API |
| `app/profil/` | Folder halaman profil dengan penamaan bahasa Indonesia. Perlu diperiksa apakah masih digunakan atau merupakan duplikasi dari `profile/`. | Frontend |
| `favicon.ico` | Ikon aplikasi pada tab browser. | Frontend |
| `globals.css` | Pengaturan CSS global aplikasi. | Frontend |
| `layout.tsx` | Layout utama yang membungkus seluruh halaman. | Frontend |
| `page.tsx` | Halaman utama atau entry point aplikasi. | Frontend |

### 7.2 Folder `components/`

Berisi komponen antarmuka yang dapat digunakan kembali pada berbagai halaman.

| Folder/File | Fungsi | Bagian |
|---|---|---|
| `dashboard/` | Komponen dashboard dan ringkasan bisnis. | Frontend |
| `AIExecutiveSummary.tsx` | Menampilkan ringkasan eksekutif hasil analisis AI. | Frontend |
| `OwnerDashboard.tsx` | Menyusun tampilan dashboard Owner. | Frontend |
| `SalesChart.tsx` | Menampilkan grafik penjualan. | Frontend |
| `SalesSummary.tsx` | Menampilkan ringkasan penjualan. | Frontend |
| `StaffDashboard.tsx` | Menyusun tampilan dashboard Tim Dapur/Admin. | Frontend |
| `forecasting/` | Komponen visualisasi forecasting. | Frontend |
| `ForecastChart.tsx` | Menampilkan grafik hasil prediksi. | Frontend |
| `ForecastSummary.tsx` | Menampilkan ringkasan hasil forecasting. | Frontend |
| `ForecastTable.tsx` | Menampilkan data prediksi dalam bentuk tabel. | Frontend |
| `inventory/` | Komponen pengelolaan stok bahan baku. | Frontend |
| `StockInputForm.tsx` | Form input sisa stok fisik. | Frontend |
| `StockStatus.tsx` | Menampilkan status stok bahan baku. | Frontend |
| `StockTable.tsx` | Menampilkan data stok dalam bentuk tabel. | Frontend |
| `layout/` | Komponen navigasi dan kerangka tampilan aplikasi. | Frontend |
| `header.tsx` | Bagian header aplikasi. | Frontend |
| `ownerNavigation.tsx` | Navigasi untuk Owner. | Frontend |
| `sidebar.tsx` | Komponen sidebar aplikasi. | Frontend |
| `StaffNavigation.tsx` | Navigasi untuk Tim Dapur/Admin. | Frontend |
| `stafNavigation.tsx` | File navigasi dengan penamaan berbeda; perlu diperiksa apakah duplikat dari `StaffNavigation.tsx`. | Frontend |
| `profile/` | Komponen pengelolaan profil pengguna. | Frontend |
| `ProfileCard.tsx` | Menampilkan informasi profil. | Frontend |
| `ProfileForm.tsx` | Form pengubahan informasi profil. | Frontend |
| `sales/` | Komponen pengelolaan dan tampilan penjualan. | Frontend |
| `SalesHistory.tsx` | Menampilkan riwayat penjualan. | Frontend |
| `SalesPreview.tsx` | Menampilkan pratinjau data penjualan sebelum diproses. | Frontend |
| `SalesUpload.tsx` | Menyediakan antarmuka pengunggahan file penjualan. | Frontend |
| `shared/` | Komponen umum yang digunakan oleh beberapa halaman. | Frontend |
| `EmptyState.tsx` | Menampilkan kondisi ketika belum ada data. | Frontend |
| `PageHeader.tsx` | Menampilkan judul dan informasi halaman. | Frontend |
| `StatCard.tsx` | Menampilkan informasi statistik dalam bentuk kartu. | Frontend |
| `StatusBadge.tsx` | Menampilkan label status data. | Frontend |
| `shopping/` | Komponen rekomendasi pembelian bahan baku. | Frontend |
| `IngredientDetail.tsx` | Menampilkan rincian kebutuhan bahan baku. | Frontend |
| `ShoppingItem.tsx` | Menampilkan satu item rekomendasi belanja. | Frontend |
| `ShoppingList.tsx` | Menampilkan daftar pembelian bahan baku. | Frontend |
| `ShoppingSummary.tsx` | Menampilkan ringkasan rekomendasi belanja. | Frontend |
| `trends/` | Komponen informasi tren pasar. | Frontend |
| `CommodityPriceCard.tsx` | Menampilkan informasi harga komoditas. | Frontend |
| `TrendFoodCard.tsx` | Menampilkan informasi tren kuliner. | Frontend |
| `TrendSummary.tsx` | Menampilkan ringkasan tren pasar. | Frontend |
| `ui/` | Komponen dasar antarmuka yang digunakan kembali. | Frontend |
| `button.tsx` | Komponen tombol. | Frontend |
| `card.tsx` | Komponen kartu. | Frontend |
| `checkbox.tsx` | Komponen kotak pilihan. | Frontend |
| `input.tsx` | Komponen input. | Frontend |
| `separator.tsx` | Komponen pemisah elemen. | Frontend |
| `sheet.tsx` | Komponen panel atau drawer. | Frontend |
| `sidebar.tsx` | Komponen dasar sidebar. | Frontend |
| `skeleton.tsx` | Placeholder ketika data sedang dimuat. | Frontend |
| `table.tsx` | Komponen tabel. | Frontend |
| `tooltip.tsx` | Komponen informasi tambahan saat elemen diarahkan atau disentuh. | Frontend |

### 7.3 Folder `hooks/`

Berisi custom React Hooks untuk mengelola logika antarmuka.

| File | Fungsi | Bagian |
|---|---|---|
| `use-mobile.ts` | Membantu mendeteksi kondisi layar mobile untuk menyesuaikan tampilan. | Frontend |
| `use-role.ts` | Membantu membaca atau mengelola informasi role pengguna untuk kebutuhan tampilan. | Frontend |

**Catatan:** Pengaturan tampilan berdasarkan role tidak menggantikan pemeriksaan hak akses pada sisi server/API.

### 7.4 Folder `lib/`

Berisi layanan pendukung aplikasi, integrasi database, validasi, tipe data, dan fungsi utilitas.

#### A. `lib/services/`

Berisi fungsi layanan untuk menghubungkan halaman dan komponen dengan endpoint API.

| File | Fungsi | Bagian |
|---|---|---|
| `forecasting.service.ts` | Mengelola permintaan dan pengambilan data forecasting. | Frontend/API Integration |
| `inventory.service.ts` | Mengelola permintaan data stok dan input stok. | Frontend/API Integration |
| `sales.service.ts` | Mengelola data penjualan dan proses pengunggahan. | Frontend/API Integration |
| `shopping.service.ts` | Mengelola data rekomendasi belanja. | Frontend/API Integration |
| `trends.service.ts` | Mengelola data tren harga dan tren kuliner. | Frontend/API Integration |

#### B. `lib/supabase/`

Berisi konfigurasi koneksi aplikasi dengan Supabase.

| File | Fungsi | Bagian |
|---|---|---|
| `client.ts` | Membuat client Supabase untuk kebutuhan akses dari sisi browser. | Integrasi |
| `server.ts` | Membuat client Supabase untuk kebutuhan akses dari sisi server. | Integrasi |

#### C. `lib/validations/`

Berisi aturan validasi data sebelum diproses.

| File | Fungsi | Bagian |
|---|---|---|
| `inventory.schema.ts` | Mendefinisikan aturan validasi input stok. | Validasi |
| `sales.schema.ts` | Mendefinisikan aturan validasi data penjualan. | Validasi |

#### D. File Utama dalam `lib/`

| File | Fungsi | Bagian |
|---|---|---|
| `constants.ts` | Menyimpan konstanta yang digunakan di berbagai bagian aplikasi. | Frontend/API |
| `mock-data.ts` | Menyimpan data simulasi untuk pengembangan dan pengujian tampilan sebelum menggunakan data API sebenarnya. | Frontend |
| `types.ts` | Mendefinisikan tipe data dan struktur objek yang digunakan aplikasi. | Frontend/API |
| `utils.ts` | Menyimpan fungsi utilitas umum yang dapat digunakan kembali. | Frontend/API |

**Catatan:** `mock-data.ts` dapat dipertahankan selama tahap pengembangan. Setelah integrasi API selesai, halaman yang sudah menggunakan data asli sebaiknya tidak lagi bergantung pada data simulasi.

### 7.5 Folder `public/`

Berisi aset statis yang dapat diakses oleh aplikasi.

| Folder/File | Fungsi | Bagian |
|---|---|---|
| `images/` | Menyimpan gambar untuk kebutuhan tampilan aplikasi. | Frontend |
| `logo/` | Menyimpan logo aplikasi. | Frontend |
| `file.svg` | Aset ikon bawaan Next.js. | Frontend |
| `globe.svg` | Aset ikon bawaan Next.js. | Frontend |
| `next.svg` | Aset logo Next.js. | Frontend |
| `vercel.svg` | Aset logo Vercel. | Frontend |
| `window.svg` | Aset ikon bawaan Next.js. | Frontend |

Aset bawaan dapat dihapus apabila sudah tidak digunakan oleh halaman atau komponen.

### 7.6 File Konfigurasi pada Root

| File | Fungsi |
|---|---|
| `.env.local` | Menyimpan konfigurasi environment dan kredensial layanan yang digunakan aplikasi. |
| `.gitignore` | Menentukan file dan folder yang tidak perlu dimasukkan ke Git. |
| `AGENTS.md` | Berisi instruksi atau panduan kerja untuk pengembangan proyek. |
| `components.json` | Konfigurasi komponen shadcn/ui. |
| `eslint.config.mjs` | Konfigurasi ESLint untuk memeriksa kualitas kode. |
| `next-env.d.ts` | Deklarasi tipe yang digunakan Next.js dan TypeScript. |
| `next.config.ts` | Konfigurasi aplikasi Next.js. |
| `package.json` | Menyimpan informasi proyek, daftar dependency, dan perintah yang tersedia. |
| `package-lock.json` | Mengunci versi dependency agar instalasi konsisten. |
| `README.md` | Dokumentasi pengantar proyek yang ditampilkan secara otomatis oleh GitHub. |
| `Project.md` | Dokumentasi lengkap mengenai deskripsi, arsitektur, struktur folder, dan cara kerja proyek. |
| `struktur-project.txt` | Dokumentasi struktur direktori proyek. |
| `struktur-proyek.txt` | File struktur direktori lainnya; perlu diperiksa apakah isinya duplikat. |
| `tsconfig.json` | Konfigurasi compiler TypeScript. |

## 8. Catatan Folder dan File yang Dihasilkan Otomatis

### 8.1 Folder `.next/`

`.next/` merupakan folder hasil proses build dan development Next.js.

Folder ini berisi hasil kompilasi, cache, file server, dan informasi build aplikasi.

**Ketentuan:**
- Tidak perlu mengubah isi folder secara manual.
- Tidak perlu dimasukkan ke repositori Git.
- Dapat dibuat ulang ketika menjalankan aplikasi.
- Jika terjadi masalah cache, folder ini dapat dihapus lalu aplikasi dijalankan kembali.

### 8.2 Folder `node_modules/`

`node_modules/` berisi seluruh package dan dependency yang diperlukan proyek.

Folder ini dibuat ketika menjalankan instalasi dependency menggunakan npm.

**Ketentuan:**
- Tidak perlu mengubah isi package secara manual.
- Tidak perlu diunggah ke GitHub.
- Dependency proyek tercatat di `package.json` dan `package-lock.json`.
- Dapat dibuat ulang dengan menjalankan `npm install`.

### 8.3 File `.env.local`

File ini menyimpan konfigurasi environment, misalnya URL Supabase dan API key.

**Ketentuan keamanan:**
- Jangan mengunggah `.env.local` ke GitHub.
- Jangan menuliskan API key atau password secara langsung di dalam kode.
- Siapkan environment variable yang sesuai pada Vercel ketika deployment.
- Pisahkan variabel publik dan rahasia server. Jangan menggunakan awalan `NEXT_PUBLIC_` untuk secret.

## 9. Hubungan Antarfolder dan Sistem

Setiap folder memiliki tanggung jawab berbeda, tetapi saling terhubung untuk menjalankan aplikasi.

### 9.1 Hubungan Komponen Frontend

1. Pengguna membuka halaman melalui folder `app/(pages)/`.
2. Halaman memanggil komponen dari folder `components/`.
3. Komponen menggunakan custom hooks dari folder `hooks/` jika dibutuhkan.
4. Halaman atau komponen mengambil data melalui layanan di `lib/services/`.
5. Layanan mengirim permintaan ke endpoint di `app/api/`.
6. API memproses permintaan dan mengakses Supabase melalui konfigurasi di `lib/supabase/`.
7. Data dikembalikan ke halaman untuk ditampilkan kepada pengguna.

### 9.2 Hubungan Data dan Validasi

| Komponen | Hubungan |
|---|---|
| `app/(pages)/` | Menampilkan halaman aplikasi. |
| `components/` | Menyediakan komponen visual untuk halaman. |
| `hooks/` | Menyediakan logika antarmuka yang dapat digunakan kembali. |
| `lib/services/` | Menghubungkan antarmuka dengan endpoint API. |
| `app/api/` | Menangani permintaan, validasi, dan proses data di sisi server. |
| `lib/validations/` | Menyediakan aturan validasi data. |
| `lib/supabase/` | Menyediakan koneksi ke database Supabase. |
| `lib/types.ts` | Menjaga konsistensi tipe dan struktur data. |
| `lib/mock-data.ts` | Menyediakan data simulasi selama pengembangan. |
| `public/` | Menyediakan aset statis untuk antarmuka. |

### 9.3 Gambaran Arsitektur

```text
USER
 │
 ▼
NEXT.JS FRONTEND
(app/ + components/)
 │
 ▼
SERVICE LAYER
(lib/services/)
 │
 ▼
REST API
(app/api/)
 │
 ├───────────────┐
 ▼               ▼
SUPABASE       EXTERNAL AI
POSTGRESQL     GEMINI API
 │               │
 ▼               ▼
DATA           AI ANALYSIS
 │               │
 └───────┬───────┘
         ▼
 DATA PROCESSING
 Forecasting + BOM + AI Summary
         │
         ▼
 SUPABASE DATABASE
         │
         ▼
 NEXT.JS FRONTEND
         │
         ▼
 DASHBOARD OWNER
 & DAFTAR BELANJA
 TIM DAPUR
```

**Catatan:** Model forecasting dan proses BOM merupakan tanggung jawab Data Science. Integrasi dan pengolahan AI merupakan tanggung jawab AI Engineering. Implementasi teknisnya dapat berada pada layanan atau engine terpisah yang terhubung melalui REST API. Diagram ini menunjukkan hubungan logis sistem, bukan berarti semua engine berada di dalam folder Next.js.

## 10. Jadwal dan Otomatisasi Operasional

| Waktu | Aktivitas | Hasil |
|---|---|---|
| Sebelum 22.00 WIB | Owner/Kasir mengunggah laporan APOS dan Tim Dapur menginput sisa stok. | Data penjualan dan stok tersedia. |
| 22.30 WIB | Nightly Pipeline berjalan otomatis. | Data diproses oleh engine terkait. |
| Setelah pemrosesan | Forecasting, BOM, rekomendasi belanja, dan analisis AI disimpan. | Hasil pemrosesan tersedia di database. |
| 04.00 WIB | Tim Dapur dan Owner membuka aplikasi. | Daftar belanja dan dashboard BI tersedia. |

## 11. Penanganan Kondisi Khusus (Fallback)

Sistem perlu menyediakan penanganan ketika terjadi kegagalan proses.

| Kondisi | Penanganan |
|---|---|
| File CSV rusak atau format tidak sesuai | Sistem menolak file dan menampilkan pesan kesalahan agar pengguna mengunggah ulang. |
| Data sisa stok tidak diinput | Sistem menggunakan asumsi sisa stok nol agar rekomendasi belanja tetap dapat dihitung, dengan kondisi tersebut perlu ditandai kepada pengguna. |
| Gemini API mengalami gangguan atau kuota habis | Sistem menggunakan cache data terakhir yang tersedia, maksimal 24 jam, dengan label `Offline Data`. |
| Informasi AI tidak dapat diverifikasi | Informasi ditandai `Perlu verifikasi` dan tidak ditampilkan sebagai angka pasti. |
| Data historis penjualan kurang dari 28 hari | Sistem menggunakan Moving Average 7-Hari sebagai alternatif forecasting. |
| Nightly Pipeline gagal | Sistem menyediakan mekanisme pemrosesan ulang atau pembaruan manual oleh admin. |
| Data BOM belum tersedia | Sistem memberikan keterangan bahwa resep belum dikonfigurasi. |

## 12. Batasan Proyek

Beberapa hal yang tidak termasuk dalam ruang lingkup pengembangan:

1. Integrasi API langsung atau modifikasi sistem kasir APOS.
2. Pembuatan aplikasi Point of Sale (POS) baru.
3. Pembuatan sistem scan OCR nota manual.
4. Manajemen stok gudang real-time untuk banyak outlet.
5. Payment gateway.
6. Pemesanan bahan baku otomatis kepada supplier.

## 13. Cara Menjalankan Proyek

### 13.1 Persyaratan

Pastikan perangkat telah memiliki:

- Node.js
- npm
- Git
- Code editor, seperti Visual Studio Code
- Akses ke Supabase dan konfigurasi environment yang diperlukan

### 13.2 Instalasi Dependency

Buka terminal pada folder proyek:

```bash
npm install
```

### 13.3 Konfigurasi Environment

Buat file `.env.local` pada root proyek dan masukkan konfigurasi yang sesuai dengan kebutuhan aplikasi.

Contoh nama variabel (sesuaikan dengan yang benar-benar digunakan kode):

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
```

Jangan mengisi variabel dengan kredensial asli di dokumentasi publik.

### 13.4 Menjalankan Development Server

```bash
npm run dev
```

Buka browser dan akses:

```text
http://localhost:3000
```

### 13.5 Pemeriksaan Kode

Menjalankan pemeriksaan TypeScript:

```bash
npx tsc --noEmit
```

Menjalankan ESLint:

```bash
npm run lint
```

Membuat production build:

```bash
npm run build
```

Menjalankan production server:

```bash
npm run start
```

Pastikan perintah yang tersedia sesuai dengan bagian `scripts` di `package.json`.

## 14. Deployment

Aplikasi direncanakan untuk dideploy menggunakan layanan berikut:

| Layanan | Kegunaan |
|---|---|
| Vercel | Hosting aplikasi Next.js dan serverless API. |
| Supabase | Database PostgreSQL dan layanan backend terkait. |
| GitHub | Penyimpanan repositori dan pengelolaan versi kode. |

Sebelum deployment, pastikan environment variable telah dikonfigurasi pada Vercel, database Supabase siap digunakan, dan endpoint API dapat diakses dengan benar.

## 15. Catatan Pengembangan

1. Gunakan `lib/types.ts` sebagai acuan tipe data agar struktur data antarkomponen tetap konsisten.
2. Pastikan nama field pada frontend, API, dan database mengikuti kontrak data yang disepakati tim.
3. Gunakan validasi pada sisi server sebelum data disimpan ke database.
4. Pastikan akses endpoint dilindungi sesuai role pengguna.
5. Gunakan data mock hanya selama pengembangan atau pengujian.
6. Lakukan pengujian sejak fitur mulai dikembangkan, bukan hanya pada akhir pengerjaan.
7. Pastikan tampilan Tim Dapur nyaman digunakan melalui HP dan dashboard Owner nyaman digunakan melalui laptop atau tablet.
8. Pastikan seluruh proses utama terintegrasi sebelum deployment.

---

**Dokumen ini menjelaskan tujuan, teknologi, struktur, dan alur kerja aplikasi Bakso Lintang Smart Stock & Business Intelligence. Detail implementasi setiap file mengikuti kondisi kode aktual dan dapat diperbarui seiring perkembangan proyek.**