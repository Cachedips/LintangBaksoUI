import type { InventoryItem, StockStatusLevel } from '@/lib/types';
import { INGREDIENT_CATEGORIES } from '@/lib/constants';

interface StockTableProps {
  ingredients: InventoryItem[];
}

const STATUS_STYLES: Record<StockStatusLevel, string> = {
  aman: 'safe',
  menipis: 'warning',
  habis: 'danger',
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
    <section className="inventory-panel">
      <div className="inventory-panel-heading">
        <h2>Daftar Bahan Baku</h2>
        <p>Informasi persediaan bahan baku Bakso Lintang.</p>
      </div>

      <div className="inventory-table-wrapper">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Bahan Baku</th>
              <th>Kategori</th>
              <th>Stok Saat Ini</th>
              <th>Stok Minimum</th>
              <th>Satuan</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {ingredients.length > 0 ? (
              ingredients.map((ingredient) => {
                const categoryLabel =
                  INGREDIENT_CATEGORIES.find(
                    (category) =>
                      category.value === ingredient.category,
                  )?.label ?? ingredient.category;

                return (
                  <tr key={ingredient.id}>
                    <td className="inventory-table-name">
                      {ingredient.name}
                    </td>
                    <td>{categoryLabel}</td>
                    <td>
                      {ingredient.currentStock.toLocaleString('id-ID')}
                    </td>
                    <td>
                      {ingredient.minimumStock.toLocaleString('id-ID')}
                    </td>
                    <td>{ingredient.unitStock}</td>
                    <td>
                      <span
                        className={`inventory-status-badge ${STATUS_STYLES[ingredient.status]}`}
                      >
                        {STATUS_LABELS[ingredient.status]}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="inventory-table-empty">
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