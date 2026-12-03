
import type {
  ApiResponse,
  ApiErrorResponse,
  SalesData,
  SalesUploadResult,
} from '@/lib/types';

const SALES_ENDPOINT = '/api/sales';
const SALES_UPLOAD_ENDPOINT = '/api/sales/upload';

// ==========================================
// GET DATA PENJUALAN
// ==========================================

export async function getSales(): Promise<ApiResponse<SalesData>> {
  const response = await fetch(SALES_ENDPOINT, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  const result = (await response.json()) as
    | ApiResponse<SalesData>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal mengambil data penjualan.'
        : result.error.message,
    );
  }

  return result;
}

// ==========================================
// UPLOAD LAPORAN PENJUALAN APOS
// ==========================================

export async function uploadSalesFile(
  file: File,
  reportDate: string,
): Promise<ApiResponse<SalesUploadResult>> {
  // Validasi file kosong
  if (file.size === 0) {
    throw new Error('File yang dipilih kosong.');
  }

  // Validasi ukuran maksimal 5 MB
  const maxFileSize = 5 * 1024 * 1024;

  if (file.size > maxFileSize) {
    throw new Error('Ukuran file maksimal 5 MB.');
  }

  // Validasi format file
  const fileExtension = file.name.split('.').pop()?.toLowerCase();

  if (fileExtension !== 'csv' && fileExtension !== 'xlsx') {
    throw new Error('Format file harus CSV atau XLSX.');
  }

  // Validasi tanggal laporan
  if (!reportDate || !/^\d{4}-\d{2}-\d{2}$/.test(reportDate)) {
    throw new Error('Tanggal laporan harus diisi dengan format YYYY-MM-DD.');
  }

  // Siapkan multipart/form-data
  const formData = new FormData();

  formData.append('file', file);
  formData.append('reportDate', reportDate);

  const response = await fetch(SALES_UPLOAD_ENDPOINT, {
    method: 'POST',
    body: formData,
  });

  const result = (await response.json()) as
    | ApiResponse<SalesUploadResult>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal mengunggah laporan penjualan.'
        : result.error.message,
    );
  }

  return result;
}
