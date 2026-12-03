
import type { DailyForecast } from '@/lib/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface ForecastTableProps {
  data: DailyForecast[];
}

export default function ForecastTable({
  data,
}: ForecastTableProps) {
  const rows = data.flatMap((day) =>
    day.items.map((item) => ({
      date: day.date,
      ...item,
    }))
  );

  const formatForecastDate = (date: string) => {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(`${date.slice(0, 10)}T00:00:00`));
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Detail Prediksi Penjualan
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Rincian proyeksi permintaan setiap menu berdasarkan tanggal.
        </p>
      </div>

      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          Belum ada data prediksi penjualan.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                <th className="px-4 py-3 font-semibold">Tanggal</th>
                <th className="px-4 py-3 font-semibold">Nama Menu</th>
                <th className="px-4 py-3 text-right font-semibold">
                  Prediksi
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Batas Bawah
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Batas Atas
                </th>
                <th className="px-4 py-3 text-right font-semibold">
                  Estimasi Pendapatan
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((item, index) => (
                <tr
                  key={`${item.menuId}-${item.date}-${index}`}
                  className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-gray-700">
                    {formatForecastDate(item.date)}
                  </td>

                  <td className="px-4 py-3 font-medium text-gray-900">
                    {item.menuName}
                  </td>

                  <td className="px-4 py-3 text-right font-semibold text-blue-700">
                    {formatNumber(item.predictedQuantity)} porsi
                  </td>

                  <td className="px-4 py-3 text-right text-gray-600">
                    {formatNumber(item.lowerBound)}
                  </td>

                  <td className="px-4 py-3 text-right text-gray-600">
                    {formatNumber(item.upperBound)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-gray-900">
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
