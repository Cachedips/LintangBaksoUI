
import { z } from 'zod';

// ==========================================
// VALIDASI TANGGAL LAPORAN
// ==========================================

const reportDateSchema = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}$/,
    'Tanggal laporan harus menggunakan format YYYY-MM-DD.',
  )
  .refine(
    (value) => {
      const date = new Date(`${value}T00:00:00`);

      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    },
    'Tanggal laporan tidak valid.',
  );

// ==========================================
// VALIDASI FILE UPLOAD APOS
// ==========================================

const salesFileSchema = z
  .instanceof(File, {
    message: 'File laporan penjualan wajib diunggah.',
  })
  .refine(
    (file) => file.size > 0,
    'File yang diunggah tidak boleh kosong.',
  )
  .refine(
    (file) => file.size <= 5 * 1024 * 1024,
    'Ukuran file maksimal 5 MB.',
  )
  .refine(
    (file) => {
      const extension = file.name.split('.').pop()?.toLowerCase();

      return extension === 'csv' || extension === 'xlsx';
    },
    'Format file harus CSV atau XLSX.',
  );

// ==========================================
// SKEMA UPLOAD PENJUALAN
// ==========================================

export const salesUploadSchema = z.object({
  file: salesFileSchema,
  reportDate: reportDateSchema,
});

// ==========================================
// TYPE DATA UPLOAD
// ==========================================

export type SalesUploadFormValues = z.infer<
  typeof salesUploadSchema
>;
