
'use client';

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const chartData = [
  { time: '08.00', actual: null, projection: 0 },
  { time: '09.00', actual: null, projection: 0 },
  { time: '10.00', actual: null, projection: 0 },
  { time: '11.00', actual: null, projection: 0 },
  { time: '12.00', actual: null, projection: 0 },
  { time: '13.00', actual: null, projection: 0 },
  { time: '14.00', actual: null, projection: 0 },
  { time: '15.00', actual: null, projection: 0 },
  { time: '16.00', actual: null, projection: 0 },
  { time: '17.00', actual: null, projection: 0 },
  { time: '18.00', actual: null, projection: 0 },
  { time: '19.00', actual: null, projection: 0 },
];

export default function DailySalesChart() {
  return (
    <section className="dashboard-card daily-sales-card">
      <div className="daily-sales-header">
        <div>
          <h2 className="dashboard-card-title daily-sales-title">
            Grafik Penjualan Hari Ini
          </h2>
          <p className="dashboard-description daily-sales-description">
            Perbandingan penjualan aktual dan proyeksi per jam
          </p>
        </div>

        <span className="dashboard-badge dashboard-badge--mock">
          Menunggu Data API
        </span>
      </div>

      <div className="daily-sales-plot">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 15, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 14, fill: '#6b7280' }}
            />

            <YAxis
              tickFormatter={(value) => `${value / 1000} rb`}
              tickLine={false}
              axisLine={false}
              width={65}
              tick={{ fontSize: 14, fill: '#6b7280' }}
            />

            <Tooltip
              formatter={(value, name) => [
                value === null
                  ? 'Belum tersedia'
                  : `Rp ${Number(value).toLocaleString('id-ID')}`,
                name,
              ]}
              contentStyle={{ fontSize: 14 }}
            />

            <Legend
              wrapperStyle={{ fontSize: 14, paddingTop: 10 }}
            />

            <Line
              type="monotone"
              dataKey="actual"
              name="Aktual"
              stroke="#047857"
              strokeWidth={3}
              connectNulls={false}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="projection"
              name="Proyeksi"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="daily-sales-note">
        Grafik akan terisi setelah data transaksi dan hasil proyeksi tersedia.
      </p>
    </section>
  );
}
