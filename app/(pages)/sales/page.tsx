
'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Clock3,
  Coins,
  ShoppingBasket,
  TrendingUp,
} from 'lucide-react';

import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import SalesUpload from '@/components/sales/SalesUpload';
import SalesHistory from '@/components/sales/SalesHistory';

import { getSales } from '@/lib/services/sales.service';
import type {
  SalesData,
  SalesUploadResult,
} from '@/lib/types';

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function SalesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [salesData, setSalesData] = useState<SalesData | null>(null);
  const [history, setHistory] = useState<SalesUploadResult[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadMessage, setLoadMessage] = useState('');

  const loadSales = useCallback(async () => {
    try {
      const result = await getSales();

      setSalesData(result);
      setLoadMessage('');
    } catch (error) {
      setSalesData(null);
      setLoadMessage(
        error instanceof Error
          ? error.message
          : 'Data penjualan belum dapat dimuat.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialSales() {
      try {
        const result = await getSales();

        if (cancelled) return;

        setSalesData(result);
        setLoadMessage('');
      } catch (error) {
        if (cancelled) return;

        setSalesData(null);
        setLoadMessage(
          error instanceof Error
            ? error.message
            : 'Data penjualan belum dapat dimuat.',
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchInitialSales();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleUploadSuccess(result: SalesUploadResult) {
    setHistory((previous) => [result, ...previous]);
    setShowHistory(true);
    setLoading(true);

    await loadSales();
  }

  return (
    <div className="owner-dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="owner-dashboard-main">
        <Header
          onMenuClick={() => setSidebarOpen((previous) => !previous)}
          title="Data Penjualan"
          description="Kelola dan unggah laporan penjualan Bakso Lintang"
        />

        <div className="owner-dashboard-content sales-page-content">
          <PageHeader
            title="Data Penjualan"
            description="Unggah dan pantau data transaksi penjualan Bakso Lintang."
            action={
              <button
                type="button"
                className="sales-history-button"
                onClick={() => setShowHistory((previous) => !previous)}
              >
                <Clock3 size={18} />
                Riwayat Upload
              </button>
            }
          />

          <div className="sales-summary-grid sales-page-stat-grid">
            <StatCard
              title="Total Pendapatan"
              value={
                loading
                  ? 'Memuat...'
                  : salesData
                    ? formatRupiah(salesData.summary.totalRevenue)
                    : '—'
              }
              description="Total pendapatan penjualan"
              icon={<Coins size={22} />}
            />

            <StatCard
              title="Total Porsi Terjual"
              value={
                loading
                  ? 'Memuat...'
                  : salesData
                    ? salesData.summary.totalPortions.toLocaleString('id-ID')
                    : '—'
              }
              description="Jumlah seluruh porsi terjual"
              icon={<ShoppingBasket size={22} />}
            />

            <StatCard
              title="Catatan Penjualan"
              value={
                loading
                  ? 'Memuat...'
                  : salesData
                    ? salesData.sales.length.toLocaleString('id-ID')
                    : '—'
              }
              description="Jumlah baris data penjualan"
              icon={<TrendingUp size={22} />}
            />
          </div>

          {!loading && !salesData && (
            <div className="sales-data-notice">
              <p>Data penjualan belum tersedia.</p>
              <span>
                {loadMessage || 'Silakan coba kembali setelah layanan tersedia.'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setLoading(true);
                  void loadSales();
                }}
              >
                Coba Lagi
              </button>
            </div>
          )}

          <SalesUpload onSuccess={handleUploadSuccess} />

          {showHistory && (
            <section className="sales-history-card">
              <div className="sales-history-heading">
                <div>
                  <h3>Riwayat Upload</h3>
                  <p>Daftar unggahan pada sesi ini.</p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowHistory(false)}
                  className="sales-history-close"
                >
                  Tutup
                </button>
              </div>

              <SalesHistory items={history} />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
