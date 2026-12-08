
'use client';

import { useCallback, useEffect, useState } from 'react';

import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import ForecastSummary from '@/components/forecasting/ForecastSummary';
import ForecastChart from '@/components/forecasting/ForecastChart';
import ForecastTable from '@/components/forecasting/ForecastTable';

import { getForecasting } from '@/lib/services/forecasting.service';
import type { ForecastingData } from '@/lib/types';

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function getNextSevenDays(): { startDate: string; endDate: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(today);
  start.setDate(start.getDate() + 1);

  const end = new Date(today);
  end.setDate(end.getDate() + 7);

  return {
    startDate: toDateKey(start),
    endDate: toDateKey(end),
  };
}

export default function ForecastingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [data, setData] = useState<ForecastingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchForecast = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const result = await getForecasting(7);
      const { startDate, endDate } = getNextSevenDays();

      const upcomingForecasts = result.forecasts
        .filter((day) => {
          const date = day.date.slice(0, 10);
          return date >= startDate && date <= endDate;
        })
        .sort((a, b) => a.date.localeCompare(b.date));

      if (upcomingForecasts.length === 0) {
        setData(null);
        setError(
          'Belum ada data prediksi untuk tujuh hari mendatang. Silakan coba lagi setelah proses forecasting dijalankan.',
        );
        return;
      }

      setData({
        ...result,
        forecasts: upcomingForecasts,
      });
    } catch (err) {
      setData(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengambil data forecasting.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchForecast();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchForecast]);

  const formatGeneratedAt = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(parsedDate);
  };

  return (
    <div className="owner-dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="owner-dashboard-main">
        <Header
          title="Proyeksi Demand"
          description="Prediksi permintaan menu untuk tujuh hari mendatang"
          onMenuClick={() => setSidebarOpen((previous) => !previous)}
        />

        <div className="owner-dashboard-content forecast-page-content">
          {loading ? (
            <section className="forecast-state-card">
              <div className="forecast-loading-spinner" />
              <p>Sedang mengambil data forecasting...</p>
            </section>
          ) : error ? (
            <section className="forecast-state-card forecast-error">
              <h2>Data forecasting belum tersedia</h2>
              <p>{error}</p>
              <button
                type="button"
                onClick={() => void fetchForecast()}
                className="forecast-primary-button"
              >
                Coba Lagi
              </button>
            </section>
          ) : data ? (
            <>
              <div className="forecast-live-meta">
                <div>
                  <span className="forecast-meta-label">Model</span>
                  <strong>{data.modelUsed}</strong>
                </div>

                <div>
                  <span className="forecast-meta-label">
                    Terakhir diperbarui
                  </span>
                  <strong>{formatGeneratedAt(data.generatedAt)}</strong>
                </div>

                <button
                  type="button"
                  onClick={() => void fetchForecast()}
                  className="forecast-secondary-button"
                >
                  Muat Ulang
                </button>
              </div>

              <ForecastSummary data={data} />
              <ForecastChart data={data.forecasts} />
              <ForecastTable data={data.forecasts} />
            </>
          ) : (
            <section className="forecast-state-card">
              <p>Belum ada data forecasting.</p>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
