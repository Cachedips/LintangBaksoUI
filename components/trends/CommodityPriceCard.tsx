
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
  const hasPrice =
    typeof data.price === 'number' && Number.isFinite(data.price);

  const hasChange =
    typeof data.changePercentage === 'number' &&
    Number.isFinite(data.changePercentage);

  const changeValue = hasChange ? data.changePercentage! : null;

  const isIncreasing = changeValue !== null && changeValue > 0;
  const isDecreasing = changeValue !== null && changeValue < 0;

  const changeColor = !hasChange
    ? 'text-gray-600 bg-gray-100'
    : isIncreasing
      ? 'text-red-600 bg-red-50'
      : isDecreasing
        ? 'text-green-600 bg-green-50'
        : 'text-gray-600 bg-gray-100';

  const changeLabel = !hasChange
    ? 'Belum diketahui'
    : isIncreasing
      ? 'Naik'
      : isDecreasing
        ? 'Turun'
        : 'Stabil';

  const parsedDate = new Date(`${data.date.slice(0, 10)}T00:00:00`);
  const hasValidDate = !Number.isNaN(parsedDate.getTime());

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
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

      <div className="mt-5">
        <p className="text-xs text-gray-500">
          Harga komoditas
        </p>

        <p className="mt-1 text-2xl font-bold text-gray-900">
          {hasPrice
            ? currencyFormatter.format(data.price!)
            : 'Belum tersedia'}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-gray-500">
            Perubahan harga
          </p>

          <p
            className={`mt-1 text-sm font-semibold ${
              !hasChange
                ? 'text-gray-500'
                : isIncreasing
                  ? 'text-red-600'
                  : isDecreasing
                    ? 'text-green-600'
                    : 'text-gray-600'
            }`}
          >
            {changeValue === null
              ? 'Belum tersedia'
              : `${changeValue > 0 ? '+' : ''}${changeValue}%`}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-500">
            Tanggal data
          </p>

          <p className="mt-1 text-sm text-gray-700">
            {hasValidDate
              ? dateFormatter.format(parsedDate)
              : 'Belum tersedia'}
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-gray-100 pt-3">
        <p className="text-xs text-gray-500">
          Sumber: {data.source || 'Tidak diketahui'}
        </p>
      </div>
    </article>
  );
}
