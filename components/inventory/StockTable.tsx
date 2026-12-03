
import type { InventoryItem, StockStatusLevel } from '@/lib/types';
import { INGREDIENT_CATEGORIES } from '@/lib/constants';

interface StockTableProps {
  ingredients: InventoryItem[];
}

const STATUS_STYLES: Record<
  StockStatusLevel,
  string
> = {
  aman: 'bg-green-100 text-green-700',
  menipis: 'bg-yellow-100 text-yellow-700',
  habis: 'bg-red-100 text-red-700',
};

const STATUS_LABELS: Record<StockStatusLevel, string> = {
  aman: 'Aman',
  menipis: 'Menipis',
  habis: 'Habis',
};

export default function StockTable({
  ingredients,
}: StockTableProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Daftar Bahan Baku
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Informasi persediaan bahan baku Bakso Lintang.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-3 font-semibold">Bahan Baku</th>
              <th className="px-5 py-3 font-semibold">Kategori</th>
              <th className="px-5 py-3 font-semibold">Stok Saat Ini</th>
              <th className="px-5 py-3 font-semibold">Stok Minimum</th>
              <th className="px-5 py-3 font-semibold">Satuan</th>
              <th className="px-5 py-3 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {ingredients.length > 0 ? (
              ingredients.map((ingredient) => {
                const categoryLabel =
                  INGREDIENT_CATEGORIES.find(
                    (category) =>
                      category.value === ingredient.category,
                  )?.label ?? ingredient.category;

                return (
                  <tr
                    key={ingredient.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-medium text-gray-900">
                      {ingredient.name}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {categoryLabel}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {ingredient.currentStock.toLocaleString('id-ID')}
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {ingredient.minimumStock.toLocaleString('id-ID')}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {ingredient.unitStock}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          STATUS_STYLES[ingredient.status]
                        }`}
                      >
                        {STATUS_LABELS[ingredient.status]}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  Belum ada data bahan baku.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
