
'use client';

import { useMemo } from 'react';
import {
  Activity,
  CalendarDays,
  ChartNoAxesCombined,
  RefreshCw,
  Utensils,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface DemoForecastRow {
  date: string;
  item_name: string;
  model_used: string;
  forecast_mean: string | number;
  p80_daily_share: string | number;
  p90_daily_share: string | number;
  weekly_p80_ceil: string | number;
  weekly_p90_ceil: string | number;
  is_inactive: string | boolean;
}

interface DemoForecastingProps {
  data: DemoForecastRow[];
  onRefresh: () => void;
}

function toNumber(value: string | number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function isInactive(value: string | boolean) {
  return value === true || String(value).toLowerCase() === 'true';
}

function numberFormat(value: number) {
  return new Intl.NumberFormat('id-ID').format(Math.round(value));
}

function formatDate(value: string, withYear = false) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: withYear ? 'long' : undefined,
    day: 'numeric',
    month: 'short',
    ...(withYear ? { year: 'numeric' as const } : {}),
  }).format(new Date(`${value.slice(0, 10)}T00:00:00`));
}

export default function DemoForecasting({
  data,
  onRefresh,
}: DemoForecastingProps) {
  const summary = useMemo(() => {
    const dailyMap = new Map<
      string,
      { date: string; quantity: number; menus: Set<string> }
    >();

    const menuMap = new Map<
      string,
      { name: string; total: number; inactive: boolean }
    >();

    const modelCounts = new Map<string, number>();

    data.forEach((row) => {
      const quantity = toNumber(row.forecast_mean);
      const inactive = isInactive(row.is_inactive);

      const day = dailyMap.get(row.date) ?? {
        date: row.date,
        quantity: 0,
        menus: new Set<string>(),
      };

      if (!inactive) {
        day.quantity += quantity;
        day.menus.add(row.item_name);
      }

      dailyMap.set(row.date, day);

      const menu = menuMap.get(row.item_name) ?? {
        name: row.item_name,
        total: 0,
        inactive,
      };

      menu.total += quantity;
      menuMap.set(row.item_name, menu);

      if (!inactive) {
        modelCounts.set(
          row.model_used,
          (modelCounts.get(row.model_used) ?? 0) + 1,
        );
      }
    });

    const daily = Array.from(dailyMap.values())
      .map((day) => ({
        date: day.date,
        quantity: day.quantity,
        menuCount: day.menus.size,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const menus = Array.from(menuMap.values());
    const activeMenus = menus.filter((menu) => !menu.inactive);
    const totalQuantity = daily.reduce(
      (total, day) => total + day.quantity,
      0,
    );

    const peakDay = [...daily].sort(
      (a, b) => b.quantity - a.quantity,
    )[0];

    const dominantModel = Array.from(modelCounts.entries()).sort(
      (a, b) => b[1] - a[1],
    )[0]?.[0] ?? '-';

    return {
      daily,
      menus,
      activeMenus,
      totalQuantity,
      peakDay,
      dominantModel,
    };
  }, [data]);

  const cards = [
    {
      title: 'Total proyeksi 7 hari',
      value: `${numberFormat(summary.totalQuantity)} porsi`,
      description: 'Akumulasi prediksi menu aktif',
      icon: ChartNoAxesCombined,
    },
    {
      title: 'Hari puncak',
      value: summary.peakDay
        ? formatDate(summary.peakDay.date, true)
        : '-',
      description: summary.peakDay
        ? `${numberFormat(summary.peakDay.quantity)} porsi diproyeksikan`
        : 'Data belum tersedia',
      icon: CalendarDays,
    },
    {
      title: 'Menu aktif',
      value: `${summary.activeMenus.length} menu`,
      description: `${summary.menus.length - summary.activeMenus.length} menu nonaktif`,
      icon: Utensils,
    },
  ];

  return (
    <div className="forecast-content">
      <section className="forecast-status-row">
        <div className="forecast-status-chip">
          <span className="forecast-status-dot" />
          Data Demo Hasil Riset Data Science
        </div>
        <div className="forecast-status-chip">
          <CalendarDays size={14} />
          Periode 25 September – 1 Oktober 2026
        </div>
        <div className="forecast-status-chip">
          <Activity size={14} />
          Model dominan: {summary.dominantModel}
        </div>
      </section>

      <div className="forecast-section-toolbar">
        <p>Proyeksi permintaan menu selama 7 hari</p>
        <button
          type="button"
          onClick={onRefresh}
          className="forecast-secondary-button"
        >
          <RefreshCw size={16} />
          Muat Ulang
        </button>
      </div>

      <section className="forecast-summary-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article className="forecast-summary-card" key={card.title}>
              <div className="forecast-summary-icon">
                <Icon size={20} />
              </div>
              <p className="forecast-summary-title">{card.title}</p>
              <h2 className="forecast-summary-value">{card.value}</h2>
              <p className="forecast-summary-description">
                {card.description}
              </p>
            </article>
          );
        })}
      </section>

      <section className="forecast-panel">
        <div className="forecast-panel-heading">
          <div>
            <h2>Tren Proyeksi Permintaan</h2>
            <p>Total prediksi harian dari seluruh menu aktif</p>
          </div>
          <span className="forecast-chart-legend">
            <span />
            Proyeksi
          </span>
        </div>

        <div className="forecast-chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={summary.daily}
              margin={{ top: 12, right: 20, left: 5, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#edf1ed"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tickFormatter={(value: string) => formatDate(value)}
                tick={{ fill: '#54816d', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#54816d', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                labelFormatter={(value) => formatDate(String(value), true)}
                formatter={(value) => [
                  `${numberFormat(Number(value))} porsi`,
                  'Proyeksi',
                ]}
              />
              <Line
                type="monotone"
                dataKey="quantity"
                name="Proyeksi"
                stroke="#087b4b"
                strokeWidth={3}
                dot={{ r: 5, fill: '#087b4b' }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="forecast-panel">
        <div className="forecast-panel-heading">
          <div>
            <h2>Proyeksi Porsi 7 Hari</h2>
            <p>Ringkasan prediksi permintaan untuk setiap tanggal</p>
          </div>
        </div>

        <div className="forecast-table-wrapper">
          <table className="forecast-daily-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th className="text-right">Proyeksi porsi</th>
                <th className="text-right">Menu aktif</th>
                <th>Model</th>
                <th>Tren</th>
              </tr>
            </thead>
            <tbody>
              {summary.daily.map((day, index) => {
                const previous = summary.daily[index - 1];
                const trend = !previous
                  ? 'Awal'
                  : day.quantity > previous.quantity
                    ? 'Naik'
                    : day.quantity < previous.quantity
                      ? 'Turun'
                      : 'Stabil';

                return (
                  <tr key={day.date}>
                    <td>{formatDate(day.date, true)}</td>
                    <td className="text-right forecast-quantity">
                      {numberFormat(day.quantity)}
                    </td>
                    <td className="text-right">{day.menuCount}</td>
                    <td>{summary.dominantModel}</td>
                    <td>
                      <span
                        className={`forecast-trend forecast-trend--${trend.toLowerCase()}`}
                      >
                        {trend}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="forecast-table-note">
          Data merupakan hasil demo riset Data Science. P80 dan P90 pada
          dataset merupakan estimasi stok mingguan, bukan rentang bawah
          dan atas prediksi. Data aktual dan akurasi model belum tersedia
          pada dataset ini.
        </p>
      </section>
    </div>
  );
}
