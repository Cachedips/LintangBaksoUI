
import type { InventoryItem, StockStatusLevel } from '@/lib/types';
import { STOCK_STATUS } from '@/lib/constants';

interface StockStatusProps {
  ingredients: InventoryItem[];
}

const STATUS_STYLES: Record<
  StockStatusLevel,
  { background: string; text: string; indicator: string }
> = {
  aman: {
    background: 'bg-green-50',
    text: 'text-green-700',
    indicator: 'bg-green-500',
  },
  menipis: {
    background: 'bg-yellow-50',
    text: 'text-yellow-700',
    indicator: 'bg-yellow-500',
  },
  habis: {
    background: 'bg-red-50',
    text: 'text-red-700',
    indicator: 'bg-red-500',
  },
};

export default function StockStatus({
  ingredients,
}: StockStatusProps) {
  const statusCounts = ingredients.reduce(
    (counts, ingredient) => {
      counts[ingredient.status] += 1;
      return counts;
    },
    {
      aman: 0,
      menipis: 0,
      habis: 0,
    },
  );

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {STOCK_STATUS.map((status) => {
        const styles = STATUS_STYLES[status.value];

        return (
          <div
            key={status.value}
            className={`rounded-xl border border-gray-200 p-5 ${styles.background}`}
          >
            <div className="flex items-center justify-between">
              <p className={`text-sm font-medium ${styles.text}`}>
                Stok {status.label}
              </p>

              <span
                className={`h-3 w-3 rounded-full ${styles.indicator}`}
              />
            </div>

            <p className={`mt-3 text-3xl font-bold ${styles.text}`}>
              {statusCounts[status.value]}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Bahan baku
            </p>
          </div>
        );
      })}
    </section>
  );
}
