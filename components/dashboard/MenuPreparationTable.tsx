
import Link from 'next/link';
import {
  ClipboardList,
  ArrowRight,
  Package,
} from 'lucide-react';

import type { ForecastingData } from '@/lib/types';

interface MenuPreparationTableProps {
  data: ForecastingData | null;
  loading: boolean;
  error: string | null;
}

export default function MenuPreparationTable({
  data,
  loading,
  error,
}: MenuPreparationTableProps) {
  const preparationItems = data?.forecasts[0]?.items ?? [];

  const preparationDate = data?.forecasts[0]?.date;

  const formattedDate = preparationDate
    ? new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
      }).format(
        new Date(`${preparationDate.slice(0, 10)}T00:00:00+07:00`),
      )
    : null;

  const statusLabel = loading
    ? 'Memuat Data'
    : error
      ? 'Tidak Tersedia'
      : preparationItems.length > 0
        ? 'Data Proyeksi'
        : 'Belum Tersedia';

  return (
    <section className="menu-preparation-card">
      <div className="menu-preparation-header">
        <div className="menu-preparation-heading">
          <div className="menu-preparation-icon">
            <ClipboardList size={20} />
          </div>

          <div>
            <h2 className="menu-preparation-title">
              Menu yang Perlu Disiapkan
            </h2>
            <p className="menu-preparation-description">
              Daftar menu berdasarkan proyeksi kebutuhan
              {formattedDate ? ` — ${formattedDate}` : ''}
            </p>
          </div>
        </div>

        <span className="menu-preparation-status">
          {statusLabel}
        </span>
      </div>

      <div className="menu-preparation-table-wrapper">
        <table className="menu-preparation-table">
          <thead>
            <tr>
              <th>Nama Menu</th>
              <th>Kategori</th>
              <th>Jumlah Disiapkan</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4}>Memuat data proyeksi...</td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={4}>Data proyeksi gagal dimuat.</td>
              </tr>
            ) : preparationItems.length === 0 ? (
              <tr>
                <td colSpan={4}>Belum ada data proyeksi untuk ditampilkan.</td>
              </tr>
            ) : (
              preparationItems.map((item) => (
                <tr key={item.menuId}>
                  <td>
                    <div className="menu-preparation-name">
                      <Package
                        size={16}
                        className="menu-preparation-package-icon"
                      />

                      <span className="menu-preparation-item-name">
                        {item.menuName}
                      </span>
                    </div>
                  </td>

                  <td className="menu-preparation-category">
                    —
                  </td>

                  <td className="menu-preparation-quantity">
                    {new Intl.NumberFormat('id-ID').format(
                      item.predictedQuantity,
                    )} porsi
                  </td>

                  <td>
                    <span className="menu-preparation-row-status">
                      Perlu disiapkan
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="menu-preparation-footer">
        <div>
          <h3 className="menu-preparation-footer-title">
            Persiapan Operasional
          </h3>

          <p className="menu-preparation-footer-description">
            Periksa kebutuhan menu dan bahan sebelum operasional.
          </p>
        </div>

        <Link
          href="/forecasting"
          className="menu-preparation-button"
        >
          Lihat Proyeksi <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
