
import type {
  ApiResponse,
  ApiErrorResponse,
  ShoppingListData,
  ShoppingItemDetail,
  ShoppingItemUpdateResult,
} from '@/lib/types';

const SHOPPING_ENDPOINT = '/api/shopping';

// ==========================================
// GET DAFTAR BELANJA
// ==========================================

export async function getShoppingList(): Promise<
  ApiResponse<ShoppingListData>
> {
  const response = await fetch(SHOPPING_ENDPOINT, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  const result = (await response.json()) as
    | ApiResponse<ShoppingListData>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal mengambil daftar belanja.'
        : result.error.message,
    );
  }

  return result;
}

// ==========================================
// GET DETAIL ITEM BELANJA
// ==========================================

export async function getShoppingItemDetail(
  id: string,
): Promise<ApiResponse<ShoppingItemDetail>> {
  const response = await fetch(
    `${SHOPPING_ENDPOINT}/${encodeURIComponent(id)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    },
  );

  const result = (await response.json()) as
    | ApiResponse<ShoppingItemDetail>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal mengambil detail item belanja.'
        : result.error.message,
    );
  }

  return result;
}

// ==========================================
// PATCH STATUS PEMBELIAN
// ==========================================

export async function updateShoppingItemStatus(
  id: string,
  isPurchased: boolean,
): Promise<ApiResponse<ShoppingItemUpdateResult>> {
  const response = await fetch(
    `${SHOPPING_ENDPOINT}/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        isPurchased,
      }),
    },
  );

  const result = (await response.json()) as
    | ApiResponse<ShoppingItemUpdateResult>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal memperbarui status pembelian.'
        : result.error.message,
    );
  }

  return result;
}
