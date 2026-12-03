
'use client';

import { useState } from 'react';
import type {
  InventoryItem,
  DailyInventoryInputPayload,
} from '@/lib/types';
import { submitDailyInventory } from '@/lib/services/inventory.service';

interface StockInputFormProps {
  ingredients: InventoryItem[];
  onSuccess?: () => void;
}

export default function StockInputForm({
  ingredients,
  onSuccess,
}: StockInputFormProps) {
  const [stockDate, setStockDate] = useState(
    new Date().toLocaleDateString('en-CA')
  );

  const [stockValues, setStockValues] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleStockChange = (ingredientId: string, value: string) => {
    setStockValues((previous) => ({
      ...previous,
      [ingredientId]: value,
    }));
  };

  const handleNotesChange = (ingredientId: string, value: string) => {
    setNotes((previous) => ({
      ...previous,
      [ingredientId]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setErrorMessage('');
    setSuccessMessage('');

    const items = ingredients
      .filter((ingredient) => stockValues[ingredient.id] !== undefined)
      .map((ingredient) => ({
        ingredientId: ingredient.id,
        physicalStock: Number(stockValues[ingredient.id]),
        ...(notes[ingredient.id]?.trim()
          ? { notes: notes[ingredient.id].trim() }
          : {}),
      }));

    if (items.length === 0) {
      setErrorMessage('Masukkan stok fisik minimal satu bahan baku.');
      return;
    }

    const hasInvalidStock = items.some(
      (item) =>
        !Number.isFinite(item.physicalStock) ||
        item.physicalStock < 0
    );

    if (hasInvalidStock) {
      setErrorMessage('Stok fisik harus berupa angka dan tidak boleh negatif.');
      return;
    }

    const payload: DailyInventoryInputPayload = {
      date: stockDate,
      items,
    };

    try {
      setIsSubmitting(true);

      const response = await submitDailyInventory(payload);
      
      if (!response.success) {
        throw new Error('Gagal menyimpan stok fisik.');
    }

      setSuccessMessage(
        `Berhasil menyimpan stok fisik untuk ${response.data.totalItemsUpdated} bahan baku.`
      );

      setStockValues({});
      setNotes({});

      onSuccess?.();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menyimpan stok fisik.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Input Stok Fisik
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Catat jumlah persediaan bahan baku berdasarkan hasil penghitungan fisik.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-5">
          <label
            htmlFor="stockDate"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Tanggal pencatatan
          </label>

          <input
            id="stockDate"
            type="date"
            value={stockDate}
            onChange={(event) => setStockDate(event.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-auto"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <th className="px-4 py-3 font-semibold">Bahan Baku</th>
                <th className="px-4 py-3 font-semibold">Stok Saat Ini</th>
                <th className="px-4 py-3 font-semibold">Stok Fisik</th>
                <th className="px-4 py-3 font-semibold">Catatan</th>
              </tr>
            </thead>

            <tbody>
              {ingredients.map((ingredient) => (
                <tr
                  key={ingredient.id}
                  className="border-b border-gray-100 last:border-0"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">
                      {ingredient.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {ingredient.category}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                    {ingredient.currentStock} {ingredient.unitStock}
                  </td>

                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Masukkan stok"
                      value={stockValues[ingredient.id] ?? ''}
                      onChange={(event) =>
                        handleStockChange(ingredient.id, event.target.value)
                      }
                      className="w-36 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                    <span className="ml-2 text-xs text-gray-500">
                      {ingredient.unitStock}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <input
                      type="text"
                      placeholder="Opsional"
                      value={notes[ingredient.id] ?? ''}
                      onChange={(event) =>
                        handleNotesChange(ingredient.id, event.target.value)
                      }
                      className="w-36 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {ingredients.length === 0 && (
          <p className="py-6 text-center text-sm text-gray-500">
            Belum ada data bahan baku yang tersedia.
          </p>
        )}

        {errorMessage && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {successMessage}
          </p>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || ingredients.length === 0}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? 'Menyimpan...' : 'Simpan Stok Fisik'}
          </button>
        </div>
      </form>
    </section>
  );
}
