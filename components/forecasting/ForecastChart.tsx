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

export default function ForecastChart({ data }: ForecastChartProps) {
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
      <section className="forecast-panel">
        <h2 className="forecast-panel-title">Prediksi Penjualan</h2>
        <p className="forecast-panel-description">
          Belum ada data prediksi penjualan yang tersedia.
        </p>
      </section>
    );
  }

  const menuNames = Array.from(
    new Set(data.flatMap((day) => day.items.map((item) => item.menuName))),
  );

  const lineColors = ['#0A6C44', '#DC2626', '#EAB308', '#000000'];

  return (
    <section className="forecast-panel">
      <div className="forecast-panel-heading">
        <div>
          <h2 className="forecast-panel-title">Prediksi Penjualan</h2>
          <p className="forecast-panel-description">
            Proyeksi jumlah penjualan setiap menu berdasarkan hasil forecasting.
          </p>
        </div>
      </div>

      <div className="forecast-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              stroke="rgba(0, 0, 0, 0.12)"
              strokeDasharray="3 3"
            />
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
