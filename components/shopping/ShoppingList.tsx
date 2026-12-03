
'use client';

import { useState } from 'react';
import type { ShoppingItem, ShoppingListData } from '@/lib/types';
import {
  formatCurrency,
  formatNumber,
  formatDate,
} from '@/lib/utils';
import { updateShoppingItemStatus } from '@/lib/services/shopping.service';

interface ShoppingListProps {
  data: ShoppingListData;
  onSuccess?: () => void;
}

export default function ShoppingList({
  data,
  onSuccess,
}: ShoppingListProps) {
  const [items, setItems] = useState<ShoppingItem[]>(data.items);
  const [loadingItems, setLoadingItems] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  const handlePurchasedChange = async (
    itemId: string,
    isPurchased: boolean
  ) => {
    setErrorMessage('');

    setLoadingItems((previous) => [...previous, itemId]);

    try {
      await updateShoppingItemStatus(itemId, isPurchased);

      setItems((previous) =>
        previous.map((item) =>
          item.id === itemId
            ? { ...item, isPurchased }
            : item
        )
      );

      onSuccess?.();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal memperbarui status pembelian.'
      );
    } finally {
      setLoadingItems((previous) =>
        previous.filter((id) => id !== itemId)
      );
    }
  };

  const purchasedCount = items.filter(
    (item) => item.isPurchased
  ).length;

  const remainingCount = items.length - purchasedCount;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Daftar Belanja Bahan Baku
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Daftar kebutuhan pembelian berdasarkan hasil forecasting dan stok tersedia.
          </p>
        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
          {formatDate(data.date)}
        </span>
      </div>

      {/* Ringkasan */}
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            Total Bahan Baku
          </p>
          <p className="mt-1 text-xl font-bold text-gray-900">
            {items.length}
          </p>
        </div>

        <div className="rounded-lg bg-green-50 p-4">
          <p className="text-xs text-green-700">
            Sudah Dibeli
          </p>
          <p className="mt-1 text-xl font-bold text-green-700">
            {purchasedCount}
          </p>
        </div>

        <div className="rounded-lg bg-orange-50 p-4">
          <p className="text-xs text-orange-700">
            Belum Dibeli
          </p>
          <p className="mt-1 text-xl font-bold text-orange-700">
            {remainingCount}
          </p>
        </div>
      </div>

      {/* Total Estimasi */}
      <div className="mb-5 rounded-lg border border-blue-100 bg-blue-50 p-4">
        <p className="text-sm text-blue-700">
          Total Estimasi Biaya Belanja
        </p>

        <p className="mt-1 text-2xl font-bold text-blue-900">
          {formatCurrency(data.totalEstimatedCost)}
        </p>
      </div>

      {/* Error */}
      {errorMessage && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {errorMessage}
        </p>
      )}

      {/* Tabel Belanja */}
      {items.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          Belum ada daftar belanja yang tersedia.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <th className="px-4 py-3 font-semibold">
                  Bahan Baku
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Kebutuhan Kotor
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Stok Tersedia
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Kebutuhan Bersih
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Jumlah Pembelian
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Estimasi Biaya
                </th>
                <th className="px-4 py-3 text-center font-semibold">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => {
                const isLoading = loadingItems.includes(item.id);

                return (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {item.ingredientName}
                    </td>

                    <td className="px-4 py-3 text-right text-gray-600">
                      {formatNumber(item.grossRequirement)}
                    </td>

                    <td className="px-4 py-3 text-right text-gray-600">
                      {formatNumber(item.remainingStock)}
                    </td>

                    <td className="px-4 py-3 text-right font-medium text-gray-900">
                      {formatNumber(item.netRequirement)}
                    </td>

                    <td className="px-4 py-3 text-right text-gray-600">
                      {formatNumber(item.purchaseQuantity)} {item.purchaseUnit}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-right text-gray-900">
                      {formatCurrency(item.estimatedSubtotal)}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <label className="inline-flex cursor-pointer items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          checked={item.isPurchased}
                          disabled={isLoading}
                          onChange={(event) =>
                            handlePurchasedChange(
                              item.id,
                              event.target.checked
                            )
                          }
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:cursor-not-allowed"
                        />

                        <span
                          className={`whitespace-nowrap text-xs font-medium ${
                            item.isPurchased
                              ? 'text-green-700'
                              : 'text-orange-700'
                          }`}
                        >
                          {isLoading
                            ? 'Menyimpan...'
                            : item.isPurchased
                              ? 'Sudah dibeli'
                              : 'Belum dibeli'}
                        </span>
                      </label>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}