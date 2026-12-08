
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Boxes,
  House,
  Package,
  ShoppingBag,
  Target,
  TrendingUp,
  UserRound,
  Upload,
} from 'lucide-react';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navigation = [
  { label: 'Beranda', href: '/dashboard', icon: House },
  { label: 'Data Penjualan', href: '/sales', icon: Upload },
  { label: 'Proyeksi Demand', href: '/forecasting', icon: TrendingUp },
  { label: 'Radar Tren', href: '/trends', icon: Target },
  { label: 'Stok', href: '/inventory', icon: Boxes },
  { label: 'Smart Belanja', href: '/shopping', icon: ShoppingBag },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/dashboard'
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  const profileActive = isActive('/profile');

  return (
    <aside
      className={`app-sidebar ${
        isOpen ? 'app-sidebar--open' : 'app-sidebar--closed'
      }`}
    >
      <Link
        href="/dashboard"
        title="Bakso Lintang"
        onClick={onClose}
        className={`sidebar-brand ${
          !isOpen ? 'sidebar-brand--closed' : ''
        }`}
      >
        <div className="sidebar-brand-icon">
          <Package size={22} strokeWidth={1.8} />
        </div>

        {isOpen && (
          <div className="sidebar-brand-text">
            <h2 className="sidebar-brand-title">Bakso Lintang</h2>
            <p className="sidebar-brand-description">
              Inventory Forecasting
            </p>
          </div>
        )}
      </Link>

      <nav className="sidebar-navigation" aria-label="Navigasi utama">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              title={!isOpen ? item.label : undefined}
              aria-current={active ? 'page' : undefined}
              className={`sidebar-link ${
                !isOpen ? 'sidebar-link--closed' : ''
              } ${active ? 'sidebar-link--active' : ''}`}
            >
              <Icon
                size={20}
                strokeWidth={1.8}
                className="sidebar-link-icon"
              />

              {isOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <Link
          href="/profile"
          onClick={onClose}
          title={!isOpen ? 'Profil' : undefined}
          aria-current={profileActive ? 'page' : undefined}
          className={`sidebar-link ${
            !isOpen ? 'sidebar-link--closed' : ''
          } ${profileActive ? 'sidebar-link--active' : ''}`}
        >
          <UserRound
            size={20}
            strokeWidth={1.8}
            className="sidebar-link-icon"
          />

          {isOpen && <span>Profil</span>}
        </Link>
      </div>
    </aside>
  );
}
