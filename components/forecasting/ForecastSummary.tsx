import type { ForecastingData } from '@/lib/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface ForecastSummaryProps {
  data: ForecastingData;
}

export default function ForecastSummary({ data }: ForecastSummaryProps) {
  const allItems = data.forecasts.flatMap((day) => day.items);

  const totalQuantity = allItems.reduce(
    (total, item) => total + item.predictedQuantity,
    0,
  );

  const totalRevenue = allItems.reduce(
    (total, item) => total + item.estimatedRevenue,
    0,
  );

  const dailyDemand = data.forecasts.map((day) => ({
    date: day.date,
    quantity: day.items.reduce(
      (total, item) => total + item.predictedQuantity,
      0,
    ),
  }));

  const peakDay = dailyDemand.reduce<
    { date: string; quantity: number } | null
  >(
    (highest, current) =>
      !highest || current.quantity > highest.quantity ? current : highest,
    null,
  );

  const menuDemand = allItems.reduce<
    Record<string, { name: string; quantity: number }>
  >((result, item) => {
    if (!result[item.menuId]) {
      result[item.menuId] = {
        name: item.menuName,
        quantity: 0,
      };
    }

    result[item.menuId].quantity += item.predictedQuantity;
    return result;
  }, {});

  const topMenu = Object.values(menuDemand).reduce<
    { name: string; quantity: number } | null
  >(
    (highest, current) =>
      !highest || current.quantity > highest.quantity ? current : highest,
    null,
  );

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
    }).format(new Date(`${date.slice(0, 10)}T00:00:00`));

  const summaryCards = [
    {
      title: 'Total Prediksi Permintaan',
      value: `${formatNumber(totalQuantity)} porsi`,
      description: `Selama ${data.periodDays} hari`,
    },
    {
      title: 'Hari Permintaan Tertinggi',
      value: peakDay ? formatDate(peakDay.date) : '-',
      description: peakDay
        ? `${formatNumber(peakDay.quantity)} porsi`
        : 'Belum tersedia',
    },
    {
      title: 'Menu Paling Diminati',
      value: topMenu?.name ?? '-',
      description: topMenu
        ? `${formatNumber(topMenu.quantity)} porsi`
        : 'Belum tersedia',
    },
    {
      title: 'Estimasi Pendapatan',
      value: formatCurrency(totalRevenue),
      description: 'Berdasarkan hasil prediksi',
    },
  ];

  return (
    <section className="forecast-summary-grid">
      {summaryCards.map((card) => (
        <article className="forecast-summary-card" key={card.title}>
          <p className="forecast-summary-title">{card.title}</p>
          <h2 className="forecast-summary-value">{card.value}</h2>
          <p className="forecast-summary-description">{card.description}</p>
        </article>
      ))}
    </section>
  );
}
