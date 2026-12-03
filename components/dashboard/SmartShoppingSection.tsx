
import Link from 'next/link';
import {
  ArrowRight,
  ShoppingCart,
  Package,
  ClipboardList,
} from 'lucide-react';

const shoppingItems = [
  {
    name: 'Total bahan perlu dibeli',
    value: 'Belum tersedia',
  },
  {
    name: 'Estimasi biaya belanja',
    value: 'Belum tersedia',
  },
  {
    name: 'Status daftar belanja',
    value: 'Menunggu forecasting',
  },
];

export default function SmartShoppingSection() {
  return (
    <section className="smart-shopping-card">
      <div className="smart-shopping-header">
        <div className="smart-shopping-heading">
          <div className="smart-shopping-icon">
            <ShoppingCart size={20} />
          </div>

          <div>
            <h2 className="smart-shopping-title">
              Smart Belanja
            </h2>
            <p className="smart-shopping-description">
              Rekomendasi pembelian bahan baku
            </p>
          </div>
        </div>

        <span className="smart-shopping-status">
          Menunggu Data API
        </span>
      </div>

      <div className="smart-shopping-grid">
        {shoppingItems.map((item, index) => {
          const Icon = [Package, ShoppingCart, ClipboardList][index];

          return (
            <article
              key={item.name}
              className="smart-shopping-item"
            >
              <Icon
                size={20}
                className="smart-shopping-item-icon"
              />

              <p className="smart-shopping-item-label">
                {item.name}
              </p>

              <p className="smart-shopping-item-value">
                {item.value}
              </p>
            </article>
          );
        })}
      </div>

      <div className="smart-shopping-link-section">
        <div>
          <h3 className="smart-shopping-link-title">
            Lihat Daftar Belanja
          </h3>

          <p className="smart-shopping-link-description">
            Periksa rekomendasi kebutuhan bahan baku.
          </p>
        </div>

        <Link
          href="/shopping"
          className="smart-shopping-button"
        >
          Buka Daftar <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
