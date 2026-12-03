
import {
  Banknote,
  Receipt,
  Star,
  TriangleAlert,
} from 'lucide-react';

const summaryData = [
  {
    title: 'Total Penjualan Hari Ini',
    value: 'Rp 0',
    description: 'Menunggu data penjualan',
    icon: Banknote,
  },
  {
    title: 'Total Transaksi',
    value: '0',
    description: 'Transaksi berhasil',
    icon: Receipt,
  },
  {
    title: 'Menu Terlaris',
    value: 'Belum tersedia',
    description: 'Menunggu data menu',
    icon: Star,
  },
  {
    title: 'Akurasi Proyeksi',
    value: '—',
    description: 'Belum ada hasil evaluasi',
    icon: TriangleAlert,
  },
];

export default function SalesSummary() {
  return (
    <section className="sales-summary-grid">
      {summaryData.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="sales-summary-card"
          >
            <div className="sales-summary-icon">
              <Icon size={25} strokeWidth={2.2} />
            </div>

            <p className="sales-summary-label">
              {item.title}
            </p>

            <h3 className="sales-summary-value">
              {item.value}
            </h3>

            <p className="sales-summary-description">
              {item.description}
            </p>
          </article>
        );
      })}
    </section>
  );
}
