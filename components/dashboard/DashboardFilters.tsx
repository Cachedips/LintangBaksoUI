
'use client';

import { useSyncExternalStore } from 'react';

export type DashboardPeriod = 'today' | '7days' | 'month';

interface DashboardFiltersProps {
  selectedPeriod: DashboardPeriod;
  onPeriodChange: (period: DashboardPeriod) => void;
}

const periods: { label: string; value: DashboardPeriod }[] = [
  { label: 'Hari ini', value: 'today' },
  { label: '7 hari', value: '7days' },
  { label: 'Bulan ini', value: 'month' },
];

function subscribeToDateChanges() {
  return () => {};
}

function getCurrentDate() {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date());
}

function getServerDate() {
  return '';
}

export default function DashboardFilters({
  selectedPeriod,
  onPeriodChange,
}: DashboardFiltersProps) {
  const currentDate = useSyncExternalStore(
    subscribeToDateChanges,
    getCurrentDate,
    getServerDate,
  );

  return (
    <section className="dashboard-filters">
      <div className="dashboard-filter-status-list">
        <span className="dashboard-filter-status">
          Periode laporan mengikuti filter
        </span>

        <span className="dashboard-filter-status">
          Data ditampilkan berdasarkan respons API
        </span>
      </div>

      <div className="dashboard-filter-toolbar">
        <h2 className="dashboard-filter-date">
          Bakso Lintang{currentDate ? `, ${currentDate}` : ''}
        </h2>

        <div className="dashboard-filter-periods">
          {periods.map((period) => {
            const active = selectedPeriod === period.value;

            return (
              <button
                key={period.value}
                type="button"
                onClick={() => onPeriodChange(period.value)}
                className={`dashboard-filter-button ${
                  active ? 'dashboard-filter-button--active' : ''
                }`}
                aria-pressed={active}
              >
                {period.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
