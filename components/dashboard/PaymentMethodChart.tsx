
'use client';

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const paymentData = [
  { name: 'Tunai', value: 0, color: '#047857' },
  { name: 'QRIS', value: 0, color: '#3B82F6' },
  { name: 'Transfer', value: 0, color: '#F59E0B' },
];

export default function PaymentMethodChart() {
  const hasData = paymentData.some((item) => item.value > 0);

  return (
    <section className="dashboard-card">
      <div className="category-chart-header">
        <div>
          <h2 className="dashboard-card-title payment-chart-title">
            Metode Pembayaran
          </h2>
          <p className="dashboard-description payment-chart-description">
            Distribusi transaksi berdasarkan pembayaran
          </p>
        </div>

        <span className="dashboard-badge dashboard-badge--mock">
          Mock Data
        </span>
      </div>

      <div className="category-chart-plot">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={paymentData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
            >
              {paymentData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => [
                `${Number(value).toLocaleString('id-ID')} transaksi`,
                'Jumlah',
              ]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="category-chart-center">
          <span className="category-chart-center-label">
            Total Transaksi
          </span>
          <span className="payment-chart-center-value">
            0
          </span>
        </div>
      </div>

      <div className="category-chart-legend">
        {paymentData.map((item) => (
          <div key={item.name} className="category-chart-legend-row">
            <div className="category-chart-legend-label">
              <span
                className="category-chart-legend-dot"
                style={{ backgroundColor: item.color }}
              />
              <span className="dashboard-chart-label">
                {item.name}
              </span>
            </div>

            <span className="payment-chart-legend-value">
              {item.value} transaksi
            </span>
          </div>
        ))}
      </div>

      {!hasData && (
        <p className="dashboard-empty">
          Data metode pembayaran belum tersedia.
        </p>
      )}
    </section>
  );
}
