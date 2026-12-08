import type { InventoryItem, StockStatusLevel } from '@/lib/types';
import { STOCK_STATUS } from '@/lib/constants';

interface StockStatusProps {
  ingredients: InventoryItem[];
}

const STATUS_STYLES: Record<
  StockStatusLevel,
  { color: string; indicator: string }
> = {
  aman: {
    color: 'safe',
    indicator: 'safe',
  },
  menipis: {
    color: 'warning',
    indicator: 'warning',
  },
  habis: {
    color: 'danger',
    indicator: 'danger',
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
    <section className="inventory-status-grid">
      {STOCK_STATUS.map((status) => {
        const styles = STATUS_STYLES[status.value];

        return (
          <article
            key={status.value}
            className="inventory-status-card"
          >
            <div className="inventory-status-top">
              <p>Stok {status.label}</p>
              <span className={`inventory-status-indicator ${styles.indicator}`} />
            </div>

            <p className={`inventory-status-number ${styles.color}`}>
              {statusCounts[status.value]}
            </p>

            <p className="inventory-status-caption">
              Bahan baku
            </p>
          </article>
        );
      })}
    </section>
  );
}