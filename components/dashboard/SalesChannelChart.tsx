
'use client';

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const channelData = [
  { name: 'Dine-in', value: 0, color: '#047857' },
  { name: 'Online', value: 0, color: '#3B82F6' },
];

export default function SalesChannelChart() {
  const hasData = channelData.some((item) => item.value > 0);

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

        <span className="dashboard-badge dashboard-badge--mock">
          Mock Data
        </span>
      </div>

      <div className="category-chart-plot">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={channelData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
            >
              {channelData.map((item) => (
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
          <span className="category-chart-center-value">
            0
          </span>
        </div>
      </div>

      <div className="category-chart-legend">
        {channelData.map((item) => (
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

            <span className="category-chart-legend-value">
              {item.value} transaksi
            </span>
          </div>
        ))}
      </div>

      {!hasData && (
        <p className="dashboard-empty">
          Data saluran penjualan belum tersedia.
        </p>
      )}
    </section>
  );
}
