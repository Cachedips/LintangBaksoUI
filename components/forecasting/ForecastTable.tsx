import type { DailyForecast } from '@/lib/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface ForecastTableProps {
  data: DailyForecast[];
}

export default function ForecastTable({ data }: ForecastTableProps) {
  const rows = data.flatMap((day) =>
    day.items.map((item) => ({
      date: day.date,
      ...item,
    })),
  );

  const formatForecastDate = (date: string) =>
    new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(`${date.slice(0, 10)}T00:00:00`));

  return (
    <section className="forecast-panel">
      <div className="forecast-panel-heading">
        <div>
          <h2 className="forecast-panel-title">Detail Prediksi Penjualan</h2>
          <p className="forecast-panel-description">
            Rincian proyeksi permintaan setiap menu berdasarkan tanggal.
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="forecast-table-empty">
          Belum ada data prediksi penjualan.
        </p>
      ) : (
        <div className="forecast-table-wrapper">
          <table className="forecast-detail-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Nama Menu</th>
                <th className="text-right">Prediksi</th>
                <th className="text-right">Batas Bawah</th>
                <th className="text-right">Batas Atas</th>
                <th className="text-right">Estimasi Pendapatan</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((item, index) => (
                <tr key={`${item.menuId}-${item.date}-${index}`}>
                  <td>{formatForecastDate(item.date)}</td>
                  <td className="forecast-menu-name">{item.menuName}</td>
                  <td className="text-right forecast-quantity">
                    {formatNumber(item.predictedQuantity)} porsi
                  </td>
                  <td className="text-right">
                    {formatNumber(item.lowerBound)}
                  </td>
                  <td className="text-right">
                    {formatNumber(item.upperBound)}
                  </td>
                  <td className="text-right forecast-revenue">
                    {formatCurrency(item.estimatedRevenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
