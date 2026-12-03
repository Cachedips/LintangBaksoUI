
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

const salesData = [
  { month: 'Jan', revenue: 0, transactions: 0 },
  { month: 'Feb', revenue: 0, transactions: 0 },
  { month: 'Mar', revenue: 0, transactions: 0 },
  { month: 'Apr', revenue: 0, transactions: 0 },
  { month: 'Mei', revenue: 0, transactions: 0 },
  { month: 'Jun', revenue: 0, transactions: 0 },
  { month: 'Jul', revenue: 0, transactions: 0 },
  { month: 'Agu', revenue: 0, transactions: 0 },
  { month: 'Sep', revenue: 0, transactions: 0 },
  { month: 'Okt', revenue: 0, transactions: 0 },
  { month: 'Nov', revenue: 0, transactions: 0 },
  { month: 'Des', revenue: 0, transactions: 0 },
];

const formatRupiah = (value: number) =>
  `Rp ${new Intl.NumberFormat('id-ID').format(value)}`;

export default function SalesChart() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-gray-900">
            Tren Penjualan
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Perbandingan omzet dan transaksi bulanan
          </p>
        </div>

        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          Mock Data
        </span>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={salesData}
            margin={{ top: 10, right: 15, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
            />

            <YAxis
              yAxisId="revenue"
              tickFormatter={(value) => `${value / 1000000} jt`}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#6b7280' }}
            />

            <YAxis
              yAxisId="transactions"
              orientation="right"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#6b7280' }}
            />

            <Tooltip
              formatter={(value, name) => [
                name === 'Omzet'
                  ? formatRupiah(Number(value))
                  : Number(value),
                name,
              ]}
            />

            <Legend />

            <Line
              yAxisId="revenue"
              type="monotone"
              dataKey="revenue"
              name="Omzet"
              stroke="#047857"
              strokeWidth={3}
              dot={false}
            />

            <Line
              yAxisId="transactions"
              type="monotone"
              dataKey="transactions"
              name="Transaksi"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        Data penjualan akan ditampilkan setelah integrasi API selesai.
      </p>
    </section>
  );
}
