
import type { CommodityPrice } from '@/lib/types';

interface CommodityPriceCardProps {
  data: CommodityPrice;
}

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export default function CommodityPriceCard({
  data,
}: CommodityPriceCardProps) {
  const isIncreasing = data.changePercentage > 0;
  const isDecreasing = data.changePercentage < 0;

  const changeColor = isIncreasing
    ? 'text-red-600 bg-red-50'
    : isDecreasing
      ? 'text-green-600 bg-green-50'
      : 'text-gray-600 bg-gray-100';

  const changeLabel = isIncreasing
    ? 'Naik'
    : isDecreasing
      ? 'Turun'
      : 'Stabil';

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Nama komoditas */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">
            {data.name}
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Wilayah: {data.region}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${changeColor}`}
        >
          {changeLabel}
        </span>
      </div>

      {/* Harga */}
      <div className="mt-5">
        <p className="text-xs text-gray-500">
          Harga komoditas
        </p>

        <p className="mt-1 text-2xl font-bold text-gray-900">
          {currencyFormatter.format(data.price)}
        </p>
      </div>

      {/* Perubahan harga */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-gray-500">
            Perubahan harga
          </p>

          <p className={`mt-1 text-sm font-semibold ${
            isIncreasing
              ? 'text-red-600'
              : isDecreasing
                ? 'text-green-600'
                : 'text-gray-600'
          }`}>
            {data.changePercentage > 0 ? '+' : ''}
            {data.changePercentage}%
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-500">
            Tanggal data
          </p>

          <p className="mt-1 text-sm text-gray-700">
            {dateFormatter.format(new Date(`${data.date.slice(0, 10)}T00:00:00`))}
          </p>
        </div>
      </div>

      {/* Sumber data */}
      <div className="mt-4 border-t border-gray-100 pt-3">
        <p className="text-xs text-gray-500">
          Sumber: {data.source}
        </p>
      </div>
    </article>
  );
}
