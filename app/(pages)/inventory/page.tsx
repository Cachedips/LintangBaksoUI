
'use client';

import { useCallback, useEffect, useState } from 'react';
import type { InventoryItem } from '@/lib/types';
import { getInventory } from '@/lib/services/inventory.service';
import StockStatus from '@/components/inventory/StockStatus';
import StockTable from '@/components/inventory/StockTable';
import StockInputForm from '@/components/inventory/StockInputForm';

export default function InventoryPage() {
  const [ingredients, setIngredients] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadInventory = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');

      const response = await getInventory();
      setIngredients(response.data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal mengambil data inventaris.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadInventory();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadInventory]);

  return (
    <main className="space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Inventaris Bahan Baku
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Pantau persediaan dan catat stok fisik bahan baku Bakso Lintang.
        </p>
      </div>

      {isLoading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          Memuat data inventaris...
        </div>
      ) : errorMessage ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm text-red-700">{errorMessage}</p>
          <button
            type="button"
            onClick={() => void loadInventory()}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <>
          <StockStatus ingredients={ingredients} />
          <StockTable ingredients={ingredients} />
          <StockInputForm
            ingredients={ingredients}
            onSuccess={() => void loadInventory()}
          />
        </>
      )}
    </main>
  );
}
