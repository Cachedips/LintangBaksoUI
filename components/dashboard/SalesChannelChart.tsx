'use client';

export default function SalesChannelChart() {
  return (
    <section className="dashboard-card">
      <div className="category-chart-header">
        <div>
          <h2 className="dashboard-card-title category-chart-title">
            Saluran Penjualan
          </h2>

          <p className="dashboard-description category-chart-description">
            Perbandingan penjualan dine-in dan online
          </p>
        </div>

        <span className="dashboard-badge">
          Belum Terintegrasi
        </span>
      </div>

      <div className="category-chart-plot">
        <div className="dashboard-empty">
          <p>Data saluran penjualan belum tersedia.</p>
          <p>
            Menunggu dukungan informasi kanal penjualan dari Backend.
          </p>
        </div>

        <div className="category-chart-center">
          <span className="category-chart-center-label">
            Total Transaksi
          </span>

          <span className="category-chart-center-value">
            —
          </span>
        </div>
      </div>

      <div className="category-chart-legend">
        <div className="category-chart-legend-row">
          <span className="dashboard-chart-label">
            Saluran penjualan
          </span>

          <span className="category-chart-legend-value">
            Belum tersedia
          </span>
        </div>
      </div>
    </section>
  );
}
