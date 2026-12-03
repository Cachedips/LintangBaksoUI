
'use client';

import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts';

import type { DailyForecast } from '@/lib/types';

interface ForecastChartProps {
  data: DailyForecast[];
}

export default function ForecastChart({
  data,
}: ForecastChartProps) {
  const chartData = data.map((day) => ({
    date: new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
    }).format(new Date(`${day.date.slice(0, 10)}T00:00:00`)),

    ...day.items.reduce<Record<string, number>>((result, item) => {
      result[item.menuName] = item.predictedQuantity;
      return result;
    }, {}),
  }));

  if (data.length === 0) {
    return (
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Prediksi Penjualan
        </h2>
        <p className="mt-4 text-sm text-gray-500">
          Belum ada data prediksi penjualan yang tersedia.
        </p>
      </section>
    );
  }

  const menuNames = Array.from(
    new Set(data.flatMap((day) => day.items.map((item) => item.menuName)))
  );

  const lineColors = [
    '#2563eb',
    '#16a34a',
    '#ea580c',
    '#9333ea',
    '#db2777',
    '#0891b2',
  ];

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Prediksi Penjualan
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Proyeksi jumlah penjualan setiap menu berdasarkan hasil forecasting.
        </p>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="date" />

            <YAxis
              allowDecimals={false}
              label={{
                value: 'Jumlah porsi',
                angle: -90,
                position: 'insideLeft',
              }}
            />

            <Tooltip />

            <Legend />

            {menuNames.map((menuName, index) => (
              <Line
                key={menuName}
                type="monotone"
                dataKey={menuName}
                name={menuName}
                stroke={lineColors[index % lineColors.length]}
                strokeWidth={2}
                connectNulls
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
