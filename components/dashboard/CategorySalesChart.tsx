
'use client';

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const categoryData = [
  { name: 'Bakso', value: 0, color: '#047857' },
  { name: 'Pelengkap', value: 0, color: '#F59E0B' },
  { name: 'Minuman', value: 0, color: '#3B82F6' },
];

export default function CategorySalesChart() {
  const hasData = categoryData.some((item) => item.value > 0);

  return (
    <section className="dashboard-card">
      <div className="category-chart-header">
        <div>
          <h2 className="dashboard-card-title category-chart-title">
            Kontribusi Kategori
          </h2>
          <p className="dashboard-description category-chart-description">
            Distribusi omzet berdasarkan kategori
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
              data={categoryData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={3}
            >
              {categoryData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) =>
                `Rp ${Number(value).toLocaleString('id-ID')}`
              }
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="category-chart-center">
          <span className="category-chart-center-label">
            Total Omzet
          </span>
          <span className="category-chart-center-value">
            Rp 0
          </span>
        </div>
      </div>

      <div className="category-chart-legend">
        {categoryData.map((item) => (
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
              Rp {item.value.toLocaleString('id-ID')}
            </span>
          </div>
        ))}
      </div>

      {!hasData && (
        <p className="dashboard-empty">
          Data kategori belum tersedia.
        </p>
      )}
    </section>
  );
}