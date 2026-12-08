
'use client';

import { Bell, Menu } from 'lucide-react';

type HeaderProps = {
  onMenuClick: () => void;
  title?: string;
  description?: string;
};

export default function Header({
  onMenuClick,
  title = 'Ringkasan Bisnis',
  description = 'Pantau penjualan dan operasional Bakso Lintang',
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Buka atau tutup sidebar"
          className="header-menu-button"
        >
          <Menu size={20} strokeWidth={1.8} />
        </button>

        <div className="header-heading">
          <h1 className="header-title">{title}</h1>
          <p className="header-description">{description}</p>
        </div>
      </div>

      <div className="header-right">
        <button
          type="button"
          aria-label="Notifikasi"
          className="header-notification-button"
        >
          <Bell size={19} strokeWidth={1.8} />
          <span className="header-notification-dot" />
        </button>

        <div className="header-user">
          <div className="header-avatar">A</div>

          <div className="header-user-details">
            <p className="header-user-name">Admin/Kasir</p>
            <p className="header-user-role">Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
}
