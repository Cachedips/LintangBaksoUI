
'use client';

import { useState } from 'react';

const periods = ['Hari ini', '7 hari', 'Bulan ini'];

export default function DashboardFilters() {
  const [selectedPeriod, setSelectedPeriod] = useState('Hari ini');

  return (
    <section className="dashboard-filters">
      {/* Status data */}
      <div className="dashboard-filter-status-list">
        <span className="dashboard-filter-status">
          Data diperbarui 06.00 WIB
        </span>

        <span className="dashboard-filter-status">
          Penjualan terakhir diunggah 13 Nov
        </span>

        <span className="dashboard-filter-status">
          Akurasi bergantung kelengkapan input harian
        </span>
      </div>

      {/* Tanggal dan filter periode */}
      <div className="dashboard-filter-toolbar">
        <h2 className="dashboard-filter-date">
          Bakso Lintang, 30 November 2026
        </h2>

        <div className="dashboard-filter-periods">
          {periods.map((period) => {
            const active = selectedPeriod === period;

            return (
              <button
                key={period}
                type="button"
                onClick={() => setSelectedPeriod(period)}
                className={`dashboard-filter-button ${
                  active ? 'dashboard-filter-button--active' : ''
                }`}
              >
                {period}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
