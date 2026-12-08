import type { ShoppingItemDetail as ShoppingItemDetailType } from '@/lib/types';
import { formatNumber } from '@/lib/utils';
import {
  Package,
  Boxes,
  ShoppingBasket,
  Calculator,
} from 'lucide-react';

interface IngredientDetailProps {
  data: ShoppingItemDetailType;
}

export default function IngredientDetail({
  data,
}: IngredientDetailProps) {
  const metrics = [
    {
      label: 'Kebutuhan Kotor',
      value: formatNumber(data.grossRequirement),
      description: 'Total kebutuhan sebelum dikurangi stok',
      icon: Calculator,
    },
    {
      label: 'Stok Tersedia',
      value: formatNumber(data.remainingStock),
      description: 'Persediaan bahan baku saat ini',
      icon: Boxes,
    },
    {
      label: 'Kebutuhan Bersih',
      value: formatNumber(data.netRequirement),
      description: 'Kebutuhan setelah dikurangi stok',
      icon: Package,
    },
    {
      label: 'Jumlah Pembelian',
      value: `${formatNumber(data.purchaseQuantity)} ${data.purchaseUnit}`,
      description: 'Jumlah yang perlu dibeli',
      icon: ShoppingBasket,
    },
  ];

  const menuSources = data.bomCalculationDetails.menuSources;

  return (
    <section className="shopping-detail-content">
      <div className="shopping-detail-ingredient">
        <div className="shopping-detail-ingredient-icon">
          <Package size={25} />
        </div>

        <div className="shopping-detail-ingredient-info">
          <p>Detail bahan baku</p>
          <h2>{data.ingredientName}</h2>
          <span>Informasi kebutuhan pembelian bahan baku</span>
        </div>

        <span
          className={`shopping-detail-status ${
            data.isPurchased ? 'is-purchased' : 'is-pending'
          }`}
        >
          <span />
          {data.isPurchased ? 'Sudah dibeli' : 'Belum dibeli'}
        </span>
      </div>

      <div className="shopping-detail-metrics">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className="shopping-detail-metric"
            >
              <div className="shopping-detail-metric-top">
                <div className="shopping-detail-metric-icon">
                  <Icon size={20} />
                </div>
              </div>

              <p className="shopping-detail-metric-label">
                {metric.label}
              </p>

              <h3>{metric.value}</h3>

              <p className="shopping-detail-metric-description">
                {metric.description}
              </p>
            </article>
          );
        })}
      </div>

      <div className="shopping-detail-sources">
        <div className="shopping-detail-section-heading">
          <div>
            <h3>Rincian Kebutuhan Berdasarkan Menu</h3>
            <p>
              Sumber kebutuhan bahan baku berdasarkan perhitungan resep.
            </p>
          </div>

          <span className="shopping-detail-source-count">
            {menuSources.length} Menu
          </span>
        </div>

        {menuSources.length === 0 ? (
          <div className="shopping-detail-empty">
            <Package size={28} />
            <p>Belum ada rincian sumber kebutuhan menu.</p>
          </div>
        ) : (
          <div className="shopping-detail-table-wrapper">
            <table className="shopping-detail-table">
              <thead>
                <tr>
                  <th>Nama Menu</th>
                  <th className="text-right">Prediksi Porsi</th>
                  <th className="text-right">Kebutuhan per Porsi</th>
                  <th className="text-right">Total Kebutuhan</th>
                </tr>
              </thead>

              <tbody>
                {menuSources.map((source, index) => (
                  <tr key={`${source.menuName}-${index}`}>
                    <td className="shopping-detail-menu-name">
                      {source.menuName}
                    </td>

                    <td className="text-right">
                      {formatNumber(source.predictedQuantity)}
                    </td>

                    <td className="text-right">
                      {formatNumber(source.quantityPerPortion)}
                    </td>

                    <td className="shopping-detail-total text-right">
                      {formatNumber(source.totalRequirement)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}