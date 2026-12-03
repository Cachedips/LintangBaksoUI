
'use client';

import { Bell, Menu } from 'lucide-react';

type HeaderProps = {
  onMenuClick: () => void;
};

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Ciutkan atau lebarkan sidebar"
          className="header-menu-button"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1 className="header-title">
            Ringkasan Bisnis
          </h1>
          <p className="header-description">
            Pantau penjualan dan operasional Bakso Lintang
          </p>
        </div>
      </div>

      <div className="header-right">
        <button
          type="button"
          aria-label="Notifikasi"
          className="header-notification-button"
        >
          <Bell size={21} />
          <span className="header-notification-dot" />
        </button>

        <div className="header-user">
          <div className="header-avatar">
            A
          </div>

          <div className="header-user-details">
            <p className="header-user-name">
              Admin/Kasir
            </p>
            <p className="header-user-role">
              Owner
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
