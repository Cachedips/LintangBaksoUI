
import { z } from 'zod';

/**
 * Validasi satu bahan baku yang dicatat dalam stok opname harian.
 */
export const dailyInventoryItemSchema = z.object({
  ingredientId: z
    .string()
    .trim()
    .min(1, 'ID bahan baku wajib diisi'),

  physicalStock: z
    .number()
    .finite('Stok harus berupa angka yang valid')
    .nonnegative('Stok fisik tidak boleh negatif'),

  notes: z
    .string()
    .trim()
    .max(500, 'Catatan maksimal 500 karakter')
    .optional(),
});

/**
 * Validasi seluruh input stok fisik harian.
 */
export const dailyInventorySchema = z.object({
  date: z
    .string()
    .date('Format tanggal harus YYYY-MM-DD'),

  items: z
    .array(dailyInventoryItemSchema)
    .min(1, 'Minimal satu bahan baku harus dicatat'),
});

/**
 * Tipe data input stok fisik.
 */
export type DailyInventoryItemInput = z.infer<
  typeof dailyInventoryItemSchema
>;

export type DailyInventoryInput = z.infer<
  typeof dailyInventorySchema
>;

/**
 * Fungsi untuk memvalidasi input stok fisik.
 */
export function validateDailyInventory(data: unknown) {
  return dailyInventorySchema.safeParse(data);
}
