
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
      ? pathname === '/dashboard'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className={`app-sidebar ${
        isOpen ? 'app-sidebar--open' : 'app-sidebar--closed'
      }`}
    >
      <Link
        href="/dashboard"
        title="Inventory Forecasting"
        onClick={onClose}
        className={`sidebar-brand ${
          !isOpen ? 'sidebar-brand--closed' : ''
        }`}
      >
        <div className="sidebar-brand-icon">
          <Package size={22} />
        </div>

        {isOpen && (
          <div>
            <h2 className="sidebar-brand-title">
              Inventory
            </h2>
            <p className="sidebar-brand-description">
              Forecasting
            </p>
          </div>
        )}
      </Link>

      <nav className="sidebar-navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              title={!isOpen ? item.label : undefined}
              className={`sidebar-link ${
                !isOpen ? 'sidebar-link--closed' : ''
              } ${
                active ? 'sidebar-link--active' : ''
              }`}
            >
              <Icon
                size={24}
                strokeWidth={2}
                className="sidebar-link-icon"
              />

              {isOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/profile"
        onClick={onClose}
        title={!isOpen ? 'Profil' : undefined}
        className={`sidebar-link ${
          !isOpen ? 'sidebar-link--closed' : ''
        }`}
      >
        <UserRound
          size={24}
          strokeWidth={2}
          className="sidebar-link-icon"
        />

        {isOpen && <span>Profil</span>}
      </Link>
    </aside>
  );
}
