
import { apiRequest } from '@/lib/api';
import type {
  InventoryItem,
  DailyInventoryInputPayload,
  DailyInventoryInputResult,
} from '@/lib/types';

const INVENTORY_ENDPOINT = '/api/inventory';

/**
 * Mengambil daftar inventaris.
 * GET /api/inventory
 */
export async function getInventory(): Promise<InventoryItem[]> {
  return apiRequest<InventoryItem[]>(INVENTORY_ENDPOINT, {
    method: 'GET',
    cache: 'no-store',
  });
}

/**
 * Menyimpan input stok fisik harian.
 * POST /api/inventory
 */
export async function submitDailyInventory(
  payload: DailyInventoryInputPayload,
): Promise<DailyInventoryInputResult> {
  return apiRequest<DailyInventoryInputResult>(INVENTORY_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
}
