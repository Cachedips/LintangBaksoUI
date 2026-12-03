
import Link from 'next/link';
import {
  ClipboardList,
  ArrowRight,
  Package,
} from 'lucide-react';

const preparationItems = [
  {
    name: 'Bakso',
    category: 'Menu Utama',
    quantity: 'Belum tersedia',
  },
  {
    name: 'Mie',
    category: 'Pelengkap',
    quantity: 'Belum tersedia',
  },
  {
    name: 'Es Teh',
    category: 'Minuman',
    quantity: 'Belum tersedia',
  },
];

export default function MenuPreparationTable() {
  return (
    <section className="menu-preparation-card">
      <div className="menu-preparation-header">
        <div className="menu-preparation-heading">
          <div className="menu-preparation-icon">
            <ClipboardList size={20} />
          </div>

          <div>
            <h2 className="menu-preparation-title">
              Menu yang Perlu Disiapkan
            </h2>
            <p className="menu-preparation-description">
              Daftar menu berdasarkan proyeksi kebutuhan
            </p>
          </div>
        </div>

        <span className="menu-preparation-status">
          Menunggu Data API
        </span>
      </div>

      <div className="menu-preparation-table-wrapper">
        <table className="menu-preparation-table">
          <thead>
            <tr>
              <th>Nama Menu</th>
              <th>Kategori</th>
              <th>Jumlah Disiapkan</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {preparationItems.map((item) => (
              <tr key={item.name}>
                <td>
                  <div className="menu-preparation-name">
                    <Package
                      size={16}
                      className="menu-preparation-package-icon"
                    />

                    <span className="menu-preparation-item-name">
                      {item.name}
                    </span>
                  </div>
                </td>

                <td className="menu-preparation-category">
                  {item.category}
                </td>

                <td className="menu-preparation-quantity">
                  {item.quantity}
                </td>

                <td>
                  <span className="menu-preparation-row-status">
                    Menunggu proyeksi
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="menu-preparation-footer">
        <div>
          <h3 className="menu-preparation-footer-title">
            Persiapan Operasional
          </h3>

          <p className="menu-preparation-footer-description">
            Periksa kebutuhan menu dan bahan sebelum operasional.
          </p>
        </div>

        <Link
          href="/forecasting"
          className="menu-preparation-button"
        >
          Lihat Proyeksi <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
