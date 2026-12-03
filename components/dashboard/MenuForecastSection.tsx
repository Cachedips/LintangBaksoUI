
import {
  CalendarDays,
  ChartNoAxesCombined,
  TrendingUp,
} from 'lucide-react';

const forecastItems = [
  {
    name: 'Bakso',
    description: 'Proyeksi permintaan menu utama',
  },
  {
    name: 'Pelengkap',
    description: 'Proyeksi permintaan menu pelengkap',
  },
  {
    name: 'Minuman',
    description: 'Proyeksi permintaan minuman',
  },
];

export default function MenuForecastSection() {
  return (
    <section className="menu-forecast-card">
      <div className="menu-forecast-header">
        <div>
          <div className="menu-forecast-heading">
            <ChartNoAxesCombined size={20} />
            <h2 className="menu-forecast-title">
              Proyeksi Menu
            </h2>
          </div>

          <p className="menu-forecast-description">
            Perkiraan kebutuhan menu berdasarkan analisis penjualan
          </p>
        </div>

        <span className="menu-forecast-status">
          Menunggu Data API
        </span>
      </div>

      <div className="menu-forecast-period">
        <CalendarDays size={17} />
        <span>Periode proyeksi: 7 hari ke depan</span>
      </div>

      <div className="menu-forecast-grid">
        {forecastItems.map((item) => (
          <article
            key={item.name}
            className="menu-forecast-item"
          >
            <div className="menu-forecast-item-icon">
              <TrendingUp size={18} />
            </div>

            <h3 className="menu-forecast-item-title">
              {item.name}
            </h3>

            <p className="menu-forecast-item-description">
              {item.description}
            </p>

            <div className="menu-forecast-item-result">
              <p className="menu-forecast-result-label">
                Prediksi permintaan
              </p>

              <p className="menu-forecast-result-value">
                Belum tersedia
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="menu-forecast-note">
        Hasil proyeksi akan ditampilkan setelah proses forecasting selesai.
      </p>
    </section>
  );
}
