# Catatan Implementasi Frontend

**Bakso Lintang – Smart Purchasing & Business Intelligence**

## 1. Status Dokumen

Dokumen ini adalah **tambahan** untuk API Contract dan JSON Contract versi 1.1.0. Tidak ada perubahan bentuk request atau response. Jika API Contract (markdown) dan JSON Contract berbeda, **JSON Contract menjadi acuan**.

## 2. Hal yang Perlu Diperhatikan Frontend

| No | Topik | Catatan untuk Frontend | Status |
|---|---|---|---|
| F1 | Dashboard | Tidak ada endpoint `/api/dashboard`. Dashboard disusun dari `/api/sales`, `/api/forecasting`, `/api/shopping`, dan `/api/trends`. Hanya untuk role `owner`. | Final |
| F2 | Field opsional di `meta` | `meta.isFallback` dan `meta.fallbackReason` bisa ada atau tidak. Perlakukan sebagai opsional, jangan diasumsikan selalu ada. | Final |
| F3 | Tampilan fallback | Jika `meta.isFallback = true`, tampilkan label pada halaman (misalnya "Data terakhir tersimpan") dan tampilkan `fallbackReason` jika ada. Berlaku untuk Inventory, Forecasting, dan Trends. | Final |
| F4 | Stok diasumsikan nol | Pada `/api/shopping`, jika `isStockFallbackZero = true`, tampilkan peringatan bahwa stok belum diinput dan nilai 0 adalah asumsi, bukan stok aktual. Field ini bisa tidak ada, anggap `false`. | Final |
| F5 | Filter status shopping | Query `status` bernilai `all`, `pending`, atau `purchased`. Nilai default `all`. | Final |
| F6 | Checklist pembelian | `PATCH /api/shopping/[id]` hanya mengirim `{ "isPurchased": true/false }`. Tidak ada `actualQuantity`, `purchasedAt`, atau catatan pembelian. Jangan membuat input untuk itu. | Final |
| F7 | Error upload APOS | `409`: file sudah pernah diunggah, tampilkan pesan duplikat. `422`: format file rusak atau menu tidak ditemukan, tampilkan pesan dari `error.message` dan `error.details` jika ada. Batas file 5 MB, format CSV atau XLSX. | Final |
| F8 | `processedRows` | Nilainya `totalRows − errorRows`. Boleh ditampilkan sebagai ringkasan hasil upload. | Final |
| F9 | `reportDate` upload | Tetap dikirim di form-data, tetapi hanya dipakai untuk validasi. Tanggal penjualan diambil dari isi file. | Final |
| F10 | Model forecasting | `modelUsed` bisa berupa `Prophet`, `SARIMA`, atau `Moving Average 7-Hari`. Tampilkan apa adanya, jangan di-hardcode. | Final |
| F11 | Trends | `commodities` dan `foodTrends` sudah dipisah oleh API. `payload` pada `foodTrends` berisi `description`, `recommendation`, dan bisa `demandFactor`. Anggap field di dalam `payload` opsional. | Final |
| F12 | ID | Semua ID yang diterima dari API berupa UUID string. | Final |
| F13 | Role dan menu | Hanya ada dua role: `owner` dan `kitchen_staff`. `kitchen_staff` hanya melihat menu Inventory dan Shopping List. Jika API membalas 403, arahkan ke halaman tanpa akses. | Final |
| F14 | Sesi | Login memakai cookie sesi. Jika API membalas 401, arahkan ke halaman login. | Final |
| F15 | Paginasi `/api/sales` | Query `page` dan `limit` tersedia, tetapi response belum memuat total data. Sementara gunakan "muat lebih banyak" atau berhenti saat data kurang dari `limit`. Jika perlu total, ajukan ke Backend sebagai field opsional. | **Menunggu persetujuan tim** |
| F16 | Master data | Tidak ada endpoint untuk menu, bahan baku, dan resep. Daftar menu hanya muncul lewat data penjualan dan forecasting, dan bahan baku lewat inventory. Jangan membuat halaman kelola master data. | Final |
| F17 | Data simulasi | Selama endpoint belum siap, gunakan `lib/mock-data.ts` dengan bentuk yang sama persis dengan contoh response di JSON Contract. | Final |

## 3. Daftar Field Opsional yang Harus Aman Jika Tidak Ada

| Field | Lokasi |
|---|---|
| `meta.isFallback` | Response inventory, forecasting, trends |
| `meta.fallbackReason` | Response yang memakai fallback |
| `data.isStockFallbackZero` | `GET /api/shopping` |
| `data.fallbacksTriggered` | Response cron (tidak dipakai Frontend) |
| `payload.demandFactor` | `foodTrends` pada `/api/trends` |
| `error.details` | Semua response error |

## 4. Pemetaan Halaman ke Endpoint

| Halaman | Endpoint | Role |
|---|---|---|
| Login | `POST /api/auth/login`, `POST /api/auth/logout` | semua |
| Dashboard | `/api/sales`, `/api/forecasting`, `/api/shopping`, `/api/trends` | owner |
| Penjualan dan Upload | `GET /api/sales`, `POST /api/sales/upload` | owner |
| Inventory | `GET /api/inventory`, `POST /api/inventory` | owner, kitchen_staff |
| Forecasting | `GET /api/forecasting` | owner |
| Trends | `GET /api/trends` | owner |
| Shopping List | `GET /api/shopping`, `GET /api/shopping/[id]`, `PATCH /api/shopping/[id]` | owner, kitchen_staff |

## 5. Hal yang Tidak Dilakukan

- Tidak mengakses database Supabase langsung dari Frontend; semua lewat REST API.
- Tidak menambah field request di luar contract.
- Tidak mengandalkan field yang hanya ada di salah satu dokumen tanpa pengecekan keberadaannya.

## 6. Cron, Pembaruan Data, dan Integrasi Hasil AI

Frontend tidak menjalankan atau mengatur AI. Frontend hanya menampilkan hasil dan menandai kapan data terakhir diperbarui.

| No | Topik | Catatan untuk Frontend | Status |
|---|---|---|---|
| F18 | Waktu pembaruan terakhir | Tampilkan "Terakhir diperbarui" memakai `data.generatedAt` untuk Forecasting dan `executiveSummary.generatedAt` untuk ringkasan. Untuk tren, pakai `date` pada item. Format tampilan ke zona waktu lokal pengguna. | Final |
| F19 | Jadwal cron | Tidak ditampilkan dan tidak bisa diatur dari aplikasi. Tidak perlu membuat halaman atau form pengaturan jadwal. | Final |
| F20 | Tombol refresh tren | Hanya untuk role `owner`, di halaman Trends. Memanggil `GET /api/trends?refresh=true`. Tampilkan loading selama proses, karena pemanggilan AI bisa lama. | **Menunggu persetujuan tim** |
| F21 | Hasil refresh dibatasi atau gagal | Jika `meta.isFallback = true`, tampilkan data yang diterima beserta `fallbackReason`, misalnya "Pembaruan terakhir sudah dilakukan, menampilkan data tersimpan". Jangan menganggapnya error, karena tidak ada kode error baru. | **Menunggu persetujuan tim** |
| F22 | Data belum tersedia | Jika forecasting, daftar belanja, atau tren belum ada karena cron belum berjalan, tampilkan keterangan "Data belum tersedia, menunggu proses harian". Jangan tampilkan angka 0 sebagai hasil. | Final |
| F23 | Perbedaan tanggal | Tanggal pada response (`date`, `targetDate`) berformat `YYYY-MM-DD` dan `generatedAt` berformat ISO UTC. Jangan menggeser tanggal `YYYY-MM-DD` saat konversi zona waktu. | Final |
| F24 | Model forecasting | Tampilkan `modelUsed` dan, jika `meta.isFallback = true` karena data riwayat pendek, tampilkan `fallbackReason` di dekat grafik. | **Menunggu persetujuan tim** |
| F25 | Tidak memicu cron | Frontend tidak pernah memanggil `POST /api/cron/daily-processing`. Endpoint itu hanya untuk pemicu terjadwal dengan `CRON_SECRET`. | Final |

### Tambahan pemetaan halaman

| Halaman | Elemen Baru | Sumber Data |
|---|---|---|
| Forecasting | Label "Terakhir diperbarui" dan model yang dipakai | `generatedAt`, `modelUsed` |
| Trends | Label "Terakhir diperbarui" dan tombol refresh (owner) | `date`, `executiveSummary.generatedAt`, `?refresh=true` |
| Dashboard | Penanda jika data fallback atau belum tersedia | `meta.isFallback`, `meta.fallbackReason` |
| Shopping List | Peringatan stok diasumsikan nol | `isStockFallbackZero` |