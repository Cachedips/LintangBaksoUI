# Bakso Lintang Smart Stock & Business Intelligence

## 1. Deskripsi Proyek

**Bakso Lintang Smart Stock & Business Intelligence** merupakan aplikasi berbasis web yang dikembangkan untuk membantu UMKM kuliner dalam mengoptimalkan perencanaan kebutuhan bahan baku dan pengambilan keputusan bisnis berdasarkan data.

Proyek ini memanfaatkan data historis transaksi penjualan dari aplikasi kasir APOS, perhitungan kebutuhan bahan baku berdasarkan resep atau *Bill of Materials* (BOM), teknologi *Time-Series Forecasting*, serta AI untuk menganalisis tren harga bahan pokok dan tren kuliner.

Sistem dirancang dengan pendekatan **Zero-Integration**, yaitu pengguna mengunggah laporan penjualan APOS dalam format CSV/XLSX tanpa integrasi API langsung atau modifikasi terhadap sistem kasir APOS.

### 1.1 Permasalahan

1. Perhitungan kebutuhan bahan baku harian masih dilakukan secara manual.
2. Terdapat risiko kelebihan atau kekurangan pembelian bahan baku.
3. Data transaksi penjualan dari APOS belum dimanfaatkan secara optimal.
4. Pemantauan tren kuliner dan harga bahan pokok belum dilakukan secara rutin.
5. Pemilik UMKM membutuhkan informasi penjualan dan rekomendasi bisnis yang mudah dipahami.

### 1.2 Solusi

Aplikasi web yang mengolah data historis penjualan, sisa stok fisik, dan matriks resep untuk menghasilkan prediksi penjualan serta rekomendasi pembelian bahan baku. Sistem juga memakai Gemini AI dengan Search Grounding untuk tren harga komoditas dan tren kuliner, lalu merangkumnya menjadi Executive AI Summary di dashboard Owner.

## 2. Target Pengguna dan Hak Akses

Aplikasi memiliki dua role pengguna. Cron Job bukan role pengguna, melainkan proses internal yang divalidasi lewat `CRON_SECRET`.

| Role Pengguna | Role Teknis | Tanggung Jawab |
|---|---|---|
| Owner | `owner` | Memantau omzet, penjualan, forecasting, tren, dan ringkasan AI. Mengunggah laporan APOS. Dapat juga melihat inventory dan daftar belanja |
| Tim Dapur/Admin | `kitchen_staff` | Menginput sisa stok fisik, melihat status stok, serta melihat dan mencentang daftar belanja |

Admin dan Kasir tidak dipisahkan menjadi role tersendiri. Upload laporan APOS hanya untuk `owner`, sesuai API Contract.

| Endpoint | owner | kitchen_staff | Cron |
|---|---|---|---|
| `/api/auth/login` | publik | publik | – |
| `/api/auth/logout` | ya | ya | – |
| `/api/sales`, `/api/sales/upload` | ya | tidak (403) | – |
| `/api/inventory` (GET, POST) | ya | ya | – |
| `/api/forecasting`, `/api/trends` | ya | tidak (403) | – |
| `/api/shopping`, `/api/shopping/[id]` | ya | ya | – |
| `/api/cron/daily-processing` | – | – | ya (`CRON_SECRET`) |

Pengaturan menu berdasarkan role di tampilan tidak menggantikan pemeriksaan hak akses di sisi server. Setiap route API tetap memeriksa role.

## 3. Fitur Utama Aplikasi

| Fitur | Deskripsi | Role |
|---|---|---|
| Upload Center | Unggah laporan APOS CSV/XLSX (maks. 5 MB). File ganda dibalas 409, format rusak atau menu tidak ditemukan dibalas 422 | owner |
| Sales Dashboard | Omzet, grafik, dan tren penjualan. Disusun dari data sales, forecasting, shopping, dan trends (tidak ada endpoint dashboard khusus) | owner |
| Sales Forecasting | Prediksi porsi per menu untuk H+1 sampai H+7 | owner |
| Market Trends | Tren harga komoditas dan tren kuliner lewat Gemini AI Search Grounding, plus tombol refresh tren (menunggu keputusan tim) | owner |
| Executive AI Summary | Ringkasan analisis penjualan, harga, dan tren | owner |
| Inventory Input dan Stock Status | Input sisa stok fisik, status `habis`, `menipis`, `aman` | owner, kitchen_staff |
| Shopping List dan Ingredient Detail | Rekomendasi belanja hasil BOM dikurangi stok, rincian perhitungan, dan checklist pembelian | owner, kitchen_staff |
| Profile | Melihat informasi profil. Tidak ada endpoint ubah profil, data diambil dari respons login | semua |

## 4. Teknologi yang Digunakan

| Teknologi | Fungsi | Bagian |
|---|---|---|
| Next.js, React, TypeScript | Aplikasi web, komponen, dan Route Handler API | Frontend & API |
| Tailwind CSS, shadcn/ui, Iconify | Tampilan, komponen UI, dan ikon | Frontend |
| Supabase PostgreSQL | Menyimpan data pengguna, penjualan, bahan baku, stok, rekomendasi belanja, hasil analisis | Database |
| Supabase Auth dan Client | Autentikasi dan koneksi. Role disimpan di tabel `profiles` | Integrasi |
| REST API | Pertukaran data antara antarmuka, database, dan layanan pemrosesan | API |
| Gemini AI | Analisis tren harga, tren kuliner, dan ringkasan eksekutif | AI Engineering |
| Python, Prophet / SARIMA | Pengembangan dan pemrosesan model forecasting | Data Science |
| Vercel | Deployment aplikasi web dan serverless API | Deployment |
| Git & GitHub | Pengelolaan versi dan kolaborasi tim | Development |

## 5. Arsitektur dan Alur Kerja Sistem

Next.js berperan sebagai aplikasi web sekaligus lapisan API. Supabase PostgreSQL menyimpan data. Hasil Data Science dan AI Engineering disimpan Backend ke tabel sesuai ERD.

### 5.1 Alur Penggunaan Utama

1. Owner mengunggah laporan penjualan APOS (CSV/XLSX).
2. Tim Dapur menginput sisa stok fisik lewat HP sebelum toko tutup, sekitar 22.00 WIB.
3. Sistem memvalidasi file. Jika tidak valid, pengguna mendapat pesan kesalahan dan diminta mengunggah ulang.
4. Data valid disimpan ke Supabase.
5. Proses harian (cron) berjalan otomatis, usulan sekitar 22.30 WIB.
6. Forecasting dan perhitungan kebutuhan bahan dengan BOM diproses.
7. Tren harga dan tren kuliner diambil lewat Gemini, lalu Executive AI Summary dibuat.
8. Hasil disimpan ke database dan diakses lewat REST API.
9. Sekitar 04.00 WIB, Tim Dapur membuka daftar belanja di HP, dan Owner melihat dashboard di laptop atau tablet.

### 5.2 Alur Pemrosesan Data

**A. Forecasting dan kebutuhan bahan baku:** baca penjualan dan stok → pilih model sesuai panjang riwayat → prediksi H+1 sampai H+7 → kalikan dengan takaran BOM (gram) → kurangi sisa stok → bulatkan ke satuan beli (Kg, Pack, Pcs) → simpan.

```text
Total Kebutuhan BOM = Prediksi Porsi × Takaran per Porsi
Kebutuhan Bersih    = Total Kebutuhan BOM − Sisa Stok Fisik
```

Jika kebutuhan bersih negatif, jumlah pembelian ditetapkan nol.

**B. AI Engineering:** ambil harga komoditas dan tren kuliner → validasi respons agar sesuai struktur JSON → simpan beserta sumber dan waktu pembaruan → buat ringkasan eksekutif satu sampai dua paragraf. Informasi berasal dari sumber publik dan tidak selalu real-time, jadi sumber dan waktu pembaruan harus ditampilkan.

**C. Sembilan tahap cron** (di `cron.service`): (1) validasi `CRON_SECRET`, (2) cek apakah hasil tanggal target sudah ada, (3) baca penjualan dan stok, (4) forecasting, (5) hitung kebutuhan bahan, (6) simpan daftar belanja, (7) ambil dan simpan tren, (8) buat ringkasan eksekutif, (9) kembalikan status tiap tahap dan `fallbacksTriggered`. Jika satu tahap gagal, tahap lain tetap dicoba.

## 6. Struktur Folder dan Fungsi

```text
bakso-lintang/
│
├── app/
│   ├── (pages)/                              # halaman pengguna (grup tidak masuk URL)
│   │   ├── dashboard/page.tsx                # ringkasan bisnis (owner)
│   │   ├── forbidden/page.tsx                # halaman 403, akses ditolak
│   │   ├── forecasting/page.tsx              # prediksi penjualan 7 hari (owner)
│   │   ├── inventory/page.tsx                # stok bahan dan input stok fisik
│   │   ├── login/page.tsx                    # login pengguna
│   │   ├── profile/page.tsx                  # profil akun (tampilan saja)
│   │   ├── sales/page.tsx                    # riwayat penjualan dan upload APOS (owner)
│   │   ├── shopping/
│   │   │   ├── page.tsx                      # daftar belanja
│   │   │   └── [id]/page.tsx                 # detail item dan perhitungan BOM
│   │   ├── trends/page.tsx                   # tren harga dan ringkasan eksekutif (owner)
│   │   └── layout.tsx                        # kerangka area setelah login
│   │
│   ├── api/                                  # 10 route.ts untuk 12 endpoint, tipis
│   │   ├── auth/
│   │   │   ├── login/route.ts                # POST login
│   │   │   └── logout/route.ts               # POST logout
│   │   ├── cron/daily-processing/route.ts    # POST proses harian (CRON_SECRET)
│   │   ├── forecasting/route.ts              # GET hasil forecasting
│   │   ├── inventory/route.ts                # GET stok, POST input stok
│   │   ├── sales/
│   │   │   ├── route.ts                      # GET data penjualan
│   │   │   └── upload/route.ts               # POST upload laporan APOS
│   │   ├── shopping/
│   │   │   ├── route.ts                      # GET daftar belanja
│   │   │   └── [id]/route.ts                 # GET detail, PATCH checklist beli
│   │   └── trends/route.ts                   # GET tren dan ringkasan AI
│   │
│   ├── favicon.ico                           # ikon tab browser
│   ├── globals.css                           # gaya global
│   ├── layout.tsx                            # layout akar aplikasi
│   └── page.tsx                              # arahkan ke /login atau /dashboard
│
├── components/                               # tampilan saja, data dari hook
│   ├── dashboard/                            # ringkasan, grafik, bagian dashboard owner dan staf
│   ├── forecasting/                          # ForecastChart, ForecastSummary, ForecastTable
│   ├── inventory/                            # StockInputForm, StockStatus, StockTable
│   ├── layout/                               # header, sidebar, OwnerNavigation, StaffNavigation
│   ├── profile/                              # ProfileCard, ProfileForm (tampilan saja)
│   ├── sales/                                # SalesHistory, SalesPreview, SalesUpload
│   ├── shared/                               # EmptyState, ErrorState, FallbackNotice,
│   │                                         # LastUpdated, LoadingState, PageHeader,
│   │                                         # StatCard, StatusBadge
│   ├── shopping/                             # IngredientDetail, ShoppingItem, ShoppingList,
│   │                                         # ShoppingSummary
│   ├── trends/                               # CommodityPriceCard, TrendFoodCard, TrendSummary
│   └── ui/                                   # komponen dasar shadcn/ui
│
├── hooks/                                    # satu-satunya jalur ambil data, panggil /api/*
│   ├── use-api.ts                            # fetch pembungkus envelope, tangani 401 dan 403
│   ├── use-forecasting.ts                    # data forecasting
│   ├── use-inventory.ts                      # data stok
│   ├── use-mobile.ts                         # deteksi layar mobile
│   ├── use-role.ts                           # role untuk tampilan menu
│   ├── use-sales.ts                          # data penjualan dan upload
│   ├── use-shopping.ts                       # data daftar belanja
│   └── use-trends.ts                         # data tren
│
├── lib/
│   ├── services/                             # logika bisnis dan query (sisi server)
│   │   ├── auth.service.ts                   # login, logout, ambil role dari profiles
│   │   ├── authorization.service.ts          # requireRole, requireCronSecret
│   │   ├── cron.service.ts                   # atur 9 tahap proses harian
│   │   ├── forecasting.service.ts            # hasil prediksi dan pemilih model
│   │   ├── inventory.service.ts              # stok dan status (habis, menipis, aman)
│   │   ├── purchasing.service.ts             # hitung BOM dan kebutuhan bersih
│   │   ├── sales.service.ts                  # data penjualan
│   │   ├── shopping.service.ts               # daftar belanja dan checklist
│   │   ├── trends.service.ts                 # tren dan ringkasan eksekutif
│   │   └── upload.service.ts                 # parsing CSV/XLSX, hash, simpan batch
│   │
│   ├── supabase/
│   │   ├── admin.ts                          # service role, hanya dipakai cron.service
│   │   ├── client.ts                         # sesi di browser, bukan query data
│   │   └── server.ts                         # klien server dengan sesi pengguna (RLS)
│   │
│   ├── validations/                          # validasi request per area endpoint
│   │   ├── auth.schema.ts                    # login
│   │   ├── cron.schema.ts                    # targetDate dan forceRerun
│   │   ├── forecasting.schema.ts             # query days
│   │   ├── inventory.schema.ts               # input stok
│   │   ├── sales.schema.ts                   # filter penjualan dan upload
│   │   ├── shopping.schema.ts                # status dan isPurchased
│   │   └── trends.schema.ts                  # query refresh
│   │
│   ├── ai.ts                                 # pemanggil Gemini, timeout, dan prompt
│   ├── api.ts                                # bentuk response sukses/error dan kelas error
│   ├── constants.ts                          # role, status stok, kode error
│   ├── mock-data.ts                          # data simulasi sesuai JSON Contract
│   ├── types.ts                              # tipe sesuai JSON Contract (sumber tunggal)
│   └── utils.ts                              # fungsi bantu umum
│
├── supabase/
│   ├── migrations/
│   │   ├── 001_create_tables.sql             # 13 tabel sesuai ERD
│   │   ├── 002_constraints_indexes.sql       # PK, FK, UK, CHECK role
│   │   └── 003_rls_policies.sql              # hak akses owner dan kitchen_staff
│   └── seed.sql                              # menu, bahan baku, resep, akun uji
│
├── docs/                                     # dokumen acuan, tanpa kode
│   ├── api-contract.md                       # API Contract (beku)
│   ├── JSON-Contract.json                    # JSON Contract (beku)
│   ├── dokumentasi-erd.md                    # penjelasan ERD
│   ├── catatan-backend.md                    # keputusan implementasi Backend
│   ├── catatan-frontend.md                   # catatan implementasi Frontend
│   ├── rencana-pengujian.md                  # target dan kasus uji
│   ├── panduan-project.md                    # panduan umum proyek
│   └── struktur-file-folder.md               # tujuan setiap file dan folder
│
├── tests/
│   ├── api/                                  # uji E1–E25, H1–H5, C1–C13
│   ├── database/                             # uji D1–D8
│   ├── services/                             # uji L1–L7, F1–F6
│   └── ui/                                   # uji I1–I8, C14–C16
│
├── public/
│   ├── assets/                               # gambar dan logo aplikasi
│   └── file.svg, globe.svg, next.svg, vercel.svg, window.svg   # aset bawaan Next.js
│
├── proxy.ts                                  # penjaga sesi halaman (di root, bukan di app/)
├── .env.example                              # nama variabel tanpa nilai (di-commit)
├── .env.local                                # rahasia lokal (tidak di-commit)
├── .gitignore                                # daftar yang tidak di-commit
├── AGENTS.md                                 # panduan kerja untuk agen AI
├── components.json                           # konfigurasi shadcn/ui
├── eslint.config.mjs                         # konfigurasi ESLint
├── next-env.d.ts                             # deklarasi tipe Next.js
├── next.config.ts                            # konfigurasi Next.js
├── package.json, package-lock.json           # dependency, skrip, dan penguncian versi
├── postcss.config.mjs                        # PostCSS untuk Tailwind (@tailwindcss/postcss)
├── Project.md                                # dokumen ini
├── README.md                                 # pengantar proyek dan cara menjalankan
└── tsconfig.json                             # konfigurasi TypeScript
```

### 6.1 Catatan Penting Struktur

| Topik | Catatan |
|---|---|
| Endpoint | Tepat 12 endpoint pada 10 `route.ts`, tanpa tambahan. `/api/shopping` hanya GET karena daftar belanja dibuat oleh cron |
| `proxy.ts` | Harus di root. Hanya mengecek ada tidaknya sesi untuk halaman. Matcher mengecualikan `/login`, `/api/auth/login`, dan `/api/cron/daily-processing`. Role diperiksa di route lewat `authorization.service` |
| `lib/services/` | Logika sisi server, dipanggil oleh `route.ts`, bukan oleh halaman atau komponen. Service tidak menerima objek `Request` dan `Response`. Klien Supabase dikirim sebagai argumen: route memberi klien sesi, `cron.service` memberi klien admin |
| `lib/supabase/admin.ts` | Hanya diimpor oleh `cron.service`. Jangan dipakai di route pengguna atau sisi klien |
| Kode error | `UNAUTHORIZED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` (409), `VALIDATION_ERROR` (400/422), `INTERNAL_ERROR` (500) |
| Grafik dashboard | `PaymentMethodChart.tsx` dan `SalesChannelChart.tsx` tidak punya sumber data di ERD maupun contract. Jangan menambah field atau endpoint untuk keduanya. Hapus, atau pakai data mock saja dan jangan tampil di halaman final |
| Penamaan | Seragamkan `OwnerNavigation.tsx` dan `StaffNavigation.tsx`. Di Windows ganti nama lewat `git mv` dua langkah |
| Master data | Menu, bahan baku, dan resep tidak punya endpoint. Diisi lewat `seed.sql` atau Supabase langsung |
| `tests/` | Tambahkan `.gitkeep` di subfolder yang masih kosong |
| `public/` | Aset bawaan Next.js aman dihapus bila tidak dipakai |

## 7. Folder dan File yang Dihasilkan Otomatis

| Item | Keterangan |
|---|---|
| `.next/` | Hasil build dan development. Tidak diubah manual dan tidak di-commit. Jika ada masalah cache, hapus lalu jalankan ulang |
| `node_modules/` | Seluruh dependency. Tidak di-commit. Dibuat ulang dengan `npm install` |
| `.env.local` | Kredensial lokal. Tidak di-commit |

### 7.1 Variabel Lingkungan

| Variabel | Fungsi | Dipakai Oleh |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Alamat proyek Supabase | Klien dan server |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Kunci publik Supabase | Klien dan server |
| `SUPABASE_SERVICE_ROLE_KEY` | Kunci admin, **rahasia** | `lib/supabase/admin.ts` (cron saja) |
| `CRON_SECRET` | Rahasia pemanggil cron, **rahasia** | `requireCronSecret` |
| `GEMINI_API_KEY` | Kunci layanan AI, **rahasia** | `lib/ai.ts` |

Ketentuan keamanan:
- Jangan mengunggah `.env.local` ke GitHub dan jangan menuliskan kunci di dalam kode.
- Variabel rahasia tidak boleh berawalan `NEXT_PUBLIC_` dan tidak boleh dipakai di kode sisi klien.
- Siapkan variabel yang sama di Vercel saat deployment.
- Server harus di-restart setelah `.env.local` diubah.

## 8. Hubungan Antarfolder dan Sistem

Alur satu arah, lapisan tidak boleh melompat:

```text
Halaman → Komponen → Hook → API Route → Service → Supabase
```

| Lapisan | Boleh Memanggil | Tidak Boleh Memanggil |
|---|---|---|
| `page.tsx` | Komponen, hook | `lib/services`, Supabase |
| Komponen | Hook, komponen lain | `fetch` langsung, `lib/services`, Supabase |
| Hook | `/api/*` lewat `use-api` | `lib/services`, Supabase |
| `route.ts` | `lib/api`, `lib/validations`, `lib/services`, `authorization.service` | Query Supabase langsung |
| `lib/services` | `lib/supabase`, `lib/ai`, service lain | Objek `Request` dan `Response` |
| `lib/supabase/admin.ts` | Hanya `cron.service` | Route pengguna atau sisi klien |

Urutan kerja di setiap `route.ts`: cek akses, validasi request, panggil service, bungkus response.

```text
USER
 │
 ▼
NEXT.JS FRONTEND (app/(pages)/ + components/)
 │
 ▼
HOOKS (hooks/, use-api)
 │
 ▼
REST API (app/api/)  ◄── proxy.ts menjaga sesi halaman
 │
 ▼
SERVICES (lib/services/)
 │
 ├───────────────┐
 ▼               ▼
SUPABASE       GEMINI API
POSTGRESQL     (lib/ai.ts)
 ▲
 │
CRON (POST /api/cron/daily-processing, CRON_SECRET)
Forecasting + BOM + Trends + AI Summary → disimpan ke Supabase
```

Prophet dan SARIMA berbasis Python, sedangkan API berjalan di Next.js. Tempat forecasting dijalankan (layanan Python terpisah yang dipanggil cron, atau Data Science mengisi hasil langsung ke `forecast_runs` dan `menu_forecasts`) masih menunggu keputusan tim (Catatan Backend B27).

## 9. Jadwal dan Otomatisasi Operasional

Jadwal adalah usulan dan belum final (Catatan Backend B18 sampai B20). Jam dan zona waktu ditetapkan Backend di konfigurasi pemicu, bukan di aplikasi. Tidak ada halaman atau endpoint untuk mengatur jadwal.

| Waktu | Aktivitas | Hasil |
|---|---|---|
| Sebelum 22.00 WIB | Owner mengunggah laporan APOS, Tim Dapur menginput sisa stok | Data penjualan dan stok tersedia |
| 22.30 WIB (usulan) | Cron memanggil `POST /api/cron/daily-processing` | Data diproses |
| Setelah pemrosesan | Forecasting, BOM, daftar belanja, tren, dan ringkasan AI disimpan | Hasil tersedia di database |
| 04.00 WIB | Tim Dapur dan Owner membuka aplikasi | Daftar belanja dan dashboard tersedia |

## 10. Penanganan Kondisi Khusus (Fallback)

| Kondisi | Penanganan |
|---|---|
| File CSV/XLSX rusak, menu tidak ditemukan, atau format tidak sesuai | Ditolak dengan 422 `VALIDATION_ERROR` beserta detail baris. File yang sudah pernah diunggah dibalas 409 `CONFLICT` |
| Sisa stok tidak diinput | Stok dianggap 0 dan `isStockFallbackZero = true`. Antarmuka menandai bahwa angka itu asumsi, bukan stok aktual |
| Gemini gangguan atau kuota habis | Menampilkan tren dan ringkasan tersimpan terbaru dengan `meta.isFallback = true` dan `fallbackReason` terisi. Data lebih dari 24 jam tetap ditampilkan dengan alasan fallback (menunggu persetujuan tim, B4) |
| Informasi AI tidak dapat diverifikasi | Ditandai `Perlu verifikasi`, tidak ditampilkan sebagai angka pasti |
| Riwayat penjualan kurang dari 28 hari | Model otomatis diganti ke Moving Average 7-Hari. `modelUsed` memuat nama model yang benar-benar dipakai |
| Satu tahap cron gagal | Tahap lain tetap dicoba. Response memuat status tiap tahap dan `fallbacksTriggered`. Kegagalan dicatat di log aplikasi dan diberitahukan ke tim. Tidak ada tabel log |
| Cron perlu dijalankan ulang | Dipicu ulang dengan `forceRerun = true`. Hasil tanggal itu diganti dalam satu transaksi tanpa data ganda |
| Data resep (BOM) belum tersedia | Antarmuka menampilkan keterangan bahwa resep belum dikonfigurasi |
| Cron belum pernah berjalan | Halaman menampilkan "Data belum tersedia, menunggu proses harian", bukan angka 0 |

## 11. Batasan Proyek

1. Integrasi API langsung atau modifikasi sistem kasir APOS.
2. Pembuatan aplikasi Point of Sale (POS) baru.
3. Sistem scan OCR nota manual.
4. Manajemen stok gudang real-time untuk banyak outlet.
5. Payment gateway.
6. Pemesanan bahan baku otomatis kepada supplier.
7. Halaman atau endpoint kelola data master (menu, bahan baku, resep) dan riwayat upload.
8. Endpoint untuk mengubah profil dan mengatur jadwal.
9. Informasi kanal penjualan dan metode pembayaran, karena tidak tersedia pada ERD.
10. Penambahan tabel, kolom, atau endpoint di luar ERD dan API Contract yang dibekukan.

## 12. Cara Menjalankan Proyek

### 12.1 Persyaratan

Node.js, npm, Git, code editor (misalnya Visual Studio Code), dan akses ke proyek Supabase.

### 12.2 Instalasi dan Konfigurasi

```bash
npm install
```

Salin `.env.example` menjadi `.env.local`, lalu isi nilainya (di PowerShell: `Copy-Item .env.example .env.local`):

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CRON_SECRET=
GEMINI_API_KEY=
```

Nilai dua variabel pertama diambil dari dashboard Supabase (Project Settings → API). Tiga variabel lainnya diisi saat tahap yang membutuhkannya. Jangan menaruh kredensial asli di dokumentasi atau repositori.

### 12.3 Menjalankan dan Memeriksa

```bash
npm run dev            # lalu buka http://localhost:3000
npx tsc --noEmit       # pemeriksaan TypeScript
npm run lint           # ESLint
npm run build          # production build
npm run start          # production server
```

Pastikan perintah sesuai dengan bagian `scripts` di `package.json`.

### 12.4 Masalah Umum

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| `Konfigurasi Supabase belum lengkap` | `.env.local` kosong atau nama variabel tidak cocok | Isi dua variabel Supabase, lalu restart server |
| `Cannot find module '@tailwindcss/postcss'` | Dependency belum terpasang, cache lama, atau versi Tailwind tidak seragam | `npm install`, hapus `.next`, jalankan ulang. Samakan versi `tailwindcss` dan `@tailwindcss/postcss` |
| `ERR_CONNECTION_REFUSED` di localhost:3000 | Server dev tidak berjalan | Jalankan `npm run dev` dan biarkan terminal terbuka |

## 13. Deployment

| Layanan | Kegunaan |
|---|---|
| Vercel | Hosting aplikasi Next.js dan serverless API |
| Supabase | Database PostgreSQL dan autentikasi |
| GitHub | Penyimpanan repositori dan pengelolaan versi |

Sebelum deployment, pastikan:
- Lima environment variable sudah dikonfigurasi di Vercel.
- Migrasi dan seed Supabase sudah dijalankan.
- Pemicu cron dapat mengirim `POST` dengan header `Authorization: Bearer <CRON_SECRET>`. Endpoint cron hanya menerima `POST`, jadi cek dulu apakah pemicu yang dipilih (GitHub Actions, `pg_cron`, layanan cron eksternal, atau Vercel Cron) bisa memanggilnya dengan metode itu. Menambah handler `GET` berarti mengubah contract dan tidak dilakukan tanpa kesepakatan tim (B20 dan B21).
- Batas durasi route cron disesuaikan dengan platform hosting.

## 14. Dokumen Acuan dan Pengujian

| Dokumen | Status | Fungsi |
|---|---|---|
| `dokumentasi-erd.md` dan gambar ERD | Beku | Struktur 13 tabel dan relasinya |
| `api-contract.md` | Beku (v1.1.0) | Spesifikasi 12 endpoint |
| `JSON-Contract.json` | Beku (v1.1.0) | Acuan bentuk data. Jika berbeda dengan API Contract markdown, JSON Contract yang dipakai |
| `catatan-backend.md` | Berlaku | Keputusan implementasi Backend (B1–B28) |
| `catatan-frontend.md` | Berlaku | Catatan implementasi Frontend (F1–F25) |
| `rencana-pengujian.md` | Berlaku | Target dan kasus uji |
| `struktur-file-folder.md` | Berlaku | Tujuan setiap file dan folder |

Jika dokumen beku ambigu atau saling berbeda, putuskan lewat Catatan Implementasi, bukan dengan mengubah dokumen beku. Temuan uji yang gagal diperbaiki di implementasi, bukan di dokumen.

Lapisan pengujian: database (D1–D8), kontrak API (E1–E25), hak akses (H1–H5), logika bisnis (L1–L7), fallback (F1–F6), cron dan integrasi hasil AI (C1–C16), integrasi FE–BE (I1–I8), dan penerimaan UAT (U1–U5).

## 15. Catatan Pengembangan

1. Gunakan `lib/types.ts` sebagai acuan tipe agar struktur data konsisten dengan JSON Contract.
2. Nama field di frontend, API, dan database mengikuti kontrak data yang disepakati.
3. Validasi request dilakukan di sisi server sebelum data disimpan.
4. Setiap route memeriksa role pengguna. Jangan mengandalkan pengaturan tampilan saja.
5. Perlakukan `meta.isFallback`, `meta.fallbackReason`, `isStockFallbackZero`, dan `payload.demandFactor` sebagai field opsional yang bisa tidak ada.
6. Gunakan data mock hanya selama pengembangan. Halaman yang sudah terhubung ke API tidak lagi bergantung pada `mock-data.ts`.
7. Jangan memanggil `/api/cron/daily-processing` dari Frontend.
8. Lakukan pengujian sejak fitur mulai dikembangkan, bukan hanya di akhir.
9. Tampilan Tim Dapur harus nyaman di HP, dan dashboard Owner nyaman di laptop atau tablet.
10. Pastikan seluruh proses utama terintegrasi sebelum deployment.

---

**Dokumen ini menjelaskan tujuan, teknologi, struktur, dan alur kerja aplikasi Bakso Lintang Smart Stock & Business Intelligence. Detail implementasi setiap file mengikuti kondisi kode aktual dan dapat diperbarui seiring perkembangan proyek.**