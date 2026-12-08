'use client';

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

import type { SalesData, MenuCategory } from '@/lib/types';

interface CategorySalesChartProps {
  data: SalesData | null;
  loading: boolean;
}

const categories: {
  key: MenuCategory;
  name: string;
  color: string;
}[] = [
  { key: 'bakso', name: 'Bakso', color: '#0A6C44' },
  { key: 'pelengkap', name: 'Pelengkap', color: '#EAB308' },
  { key: 'minuman', name: 'Minuman', color: '#DC2626' },
];

export default function CategorySalesChart({
  data,
  loading,
}: CategorySalesChartProps) {
  const categoryData = categories.map((category) => ({
    ...category,
    value: (data?.sales ?? [])
      .filter((sale) => sale.category === category.key)
      .reduce((total, sale) => total + sale.revenue, 0),
  }));

  const totalRevenue = categoryData.reduce(
    (total, item) => total + item.value,
    0,
  );

  const hasData = totalRevenue > 0;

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

        <span className="dashboard-badge">
          {loading ? 'Memuat Data' : hasData ? 'Data Aktual' : 'Belum Ada Data'}
        </span>
      </div>

      <div className="category-chart-plot">
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData.filter((item) => item.value > 0)}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={3}
              >
                {categoryData
                  .filter((item) => item.value > 0)
                  .map((item) => (
                    <Cell key={item.key} fill={item.color} />
                  ))}
              </Pie>

              <Tooltip
                formatter={(value) =>
                  `Rp ${Number(value).toLocaleString('id-ID')}`
                }
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="dashboard-empty">
            {loading
              ? 'Memuat data kategori...'
              : 'Data kategori belum tersedia.'}
          </div>
        )}

        <div className="category-chart-center">
          <span className="category-chart-center-label">
            Total Omzet
          </span>

          <span className="category-chart-center-value">
            {hasData
              ? `Rp ${totalRevenue.toLocaleString('id-ID')}`
              : '—'}
          </span>
        </div>
      </div>

      <div className="category-chart-legend">
        {categoryData.map((item) => (
          <div key={item.key} className="category-chart-legend-row">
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
              {hasData
                ? `Rp ${item.value.toLocaleString('id-ID')}`
                : '—'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
