
import {
  Bot,
  Lightbulb,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

import type { ExecutiveSummary } from '@/lib/types';

interface TrendSummaryProps {
  data: ExecutiveSummary;
}

export default function TrendSummary({
  data,
}: TrendSummaryProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-green-100 p-3 text-green-700">
            <Bot size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Ringkasan Analisis AI
            </h2>
            <p className="text-sm text-gray-500">
              Analisis tren pasar dan rekomendasi bisnis
            </p>
          </div>
        </div>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          <Sparkles size={13} className="mr-1 inline" />
          Analisis tersedia
        </span>
      </div>

      <div className="mt-5 rounded-lg bg-gray-50 p-4">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-green-700" />
          <h3 className="font-semibold text-gray-900">
            {data.headline}
          </h3>
        </div>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          {data.content}
        </p>
      </div>

      {data.actionItems.length > 0 && (
        <div className="mt-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Lightbulb size={17} className="text-amber-500" />
            Rekomendasi Tindakan
          </h3>

          <ul className="mt-3 space-y-3">
            {data.actionItems.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
              >
                <TrendingUp
                  size={16}
                  className="mt-1 shrink-0 text-green-700"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.generatedAt && (
        <p className="mt-5 border-t border-gray-100 pt-3 text-xs text-gray-400">
          Dibuat: {new Intl.DateTimeFormat('id-ID', {
            dateStyle: 'long',
            timeStyle: 'short',
          }).format(new Date(data.generatedAt))}
        </p>
      )}
    </section>
  );
}
