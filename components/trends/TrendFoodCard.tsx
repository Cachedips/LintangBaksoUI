
import type { FoodTrend } from '@/lib/types';

interface TrendFoodCardProps {
  data: FoodTrend;
}

export default function TrendFoodCard({
  data,
}: TrendFoodCardProps) {
  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${data.date.slice(0, 10)}T00:00:00`));

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <span className="text-xs font-medium text-purple-700">
              Food Trend
            </span>
          </div>

          <h3 className="text-base font-semibold text-gray-900">
            {data.name}
          </h3>
        </div>

        <span className="shrink-0 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
          Tren Kuliner
        </span>
      </div>

      {/* Deskripsi tren */}
      <div className="mt-4">
        <h4 className="text-sm font-semibold text-gray-800">
          Deskripsi Tren
        </h4>

        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
          {data.payload.description}
        </p>
      </div>

      {/* Rekomendasi AI */}
      <div className="mt-4 rounded-lg bg-blue-50 p-4">
        <div className="flex items-center gap-2">
          <span>💡</span>
          <h4 className="text-sm font-semibold text-blue-900">
            Rekomendasi AI
          </h4>
        </div>

        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-blue-800">
          {data.payload.recommendation}
        </p>
      </div>

      {/* Tanggal */}
      <div className="mt-4 border-t border-gray-100 pt-3">
        <p className="text-xs text-gray-500">
          Tanggal informasi: {formattedDate}
        </p>
      </div>
    </article>
  );
}
