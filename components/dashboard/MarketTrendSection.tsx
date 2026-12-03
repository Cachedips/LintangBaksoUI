
import Link from 'next/link';
import {
  ArrowRight,
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';

const trendItems = [
  {
    name: 'Harga Daging Sapi',
    category: 'Harga Bahan Baku',
    status: 'Menunggu Data',
    direction: 'neutral',
  },
  {
    name: 'Harga Bawang Putih',
    category: 'Harga Bahan Baku',
    status: 'Menunggu Data',
    direction: 'neutral',
  },
  {
    name: 'Tren Permintaan Bakso',
    category: 'Tren Pasar',
    status: 'Menunggu Data',
    direction: 'neutral',
  },
];

export default function MarketTrendSection() {
  return (
    <section className="rounded-2xl border border-[#b7cbb9] bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087b4b] text-white">
            <Activity size={20} />
          </div>

          <div>
            <h2 className="text-base font-bold text-[#087b4b]">
              Radar Tren Pasar
            </h2>
            <p className="text-xs text-gray-500">
              Pemantauan harga bahan baku dan tren pasar
            </p>
          </div>
        </div>

        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
          Menunggu Data API
        </span>
      </div>

      <div className="space-y-3">
        {trendItems.map((item) => (
          <article
            key={item.name}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d7e4d9] p-4"
          >
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {item.category}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {item.direction === 'up' ? (
                <TrendingUp size={17} className="text-red-500" />
              ) : item.direction === 'down' ? (
                <TrendingDown size={17} className="text-green-600" />
              ) : (
                <Minus size={17} className="text-gray-400" />
              )}

              <span className="rounded-full bg-gray-100 px-3 py-1 text-[10px] font-medium text-gray-600">
                {item.status}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-green-50 p-4">
        <div>
          <h3 className="text-sm font-semibold text-[#087b4b]">
            Pantau Kondisi Pasar
          </h3>
          <p className="mt-1 text-xs text-gray-600">
            Lihat analisis harga dan perkembangan tren pasar.
          </p>
        </div>

        <Link
          href="/trends"
          className="inline-flex items-center gap-2 rounded-xl bg-[#087b4b] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#06633e]"
        >
          Buka Radar Tren <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
