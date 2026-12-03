
import type {
  ApiResponse,
  ApiErrorResponse,
  InventoryItem,
  DailyInventoryInputPayload,
  DailyInventoryInputResult,
} from '@/lib/types';

const INVENTORY_ENDPOINT = '/api/inventory';

/**
 * Mengambil daftar inventaris dari API.
 */
export async function getInventory(): Promise<ApiResponse<InventoryItem[]>> {
  const response = await fetch(INVENTORY_ENDPOINT, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  const result = (await response.json()) as
    | ApiResponse<InventoryItem[]>
    | ApiErrorResponse;

if (!response.ok) {
  throw new Error(
    !result.success
      ? result.error?.message ?? 'Gagal mengambil data inventaris.'
      : 'Gagal mengambil data inventaris.',
  );
}

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result;
}

/**
 * Menyimpan input stok fisik harian.
 */
export async function submitDailyInventory(
  payload: DailyInventoryInputPayload,
): Promise<ApiResponse<DailyInventoryInputResult>> {
  const response = await fetch(INVENTORY_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const result = (await response.json()) as
    | ApiResponse<DailyInventoryInputResult>
    | ApiErrorResponse;

  if (!response.ok) {
    throw new Error(
      result.success
        ? 'Gagal menyimpan input stok harian.'
        : result.error.message,
    );
  }

  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result;
}
