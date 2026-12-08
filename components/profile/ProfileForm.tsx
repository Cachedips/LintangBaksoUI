
'use client';

import { useState } from 'react';
import {
  BookOpen,
  Settings,
  LockKeyhole,
  Mail,
  KeyRound,
  Trash2,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Info,
  History,
  Clock3,
  Monitor,
  ChevronDown,
} from 'lucide-react';

type Section = 'guide' | 'settings';

const activities = [
  {
    title: 'Login ke akun',
    description: 'Pengguna berhasil masuk ke aplikasi Bakso Lintang.',
    date: '8 Desember 2026',
    time: '08.30 WIB',
    icon: LogOut,
  },
  {
    title: 'Membuka halaman Profil',
    description: 'Pengguna membuka halaman informasi akun.',
    date: '8 Desember 2026',
    time: '08.35 WIB',
    icon: Monitor,
  },
  {
    title: 'Membuka halaman Dashboard',
    description: 'Pengguna mengakses ringkasan operasional.',
    date: '7 Desember 2026',
    time: '16.20 WIB',
    icon: Monitor,
  },
  {
    title: 'Login ke akun',
    description: 'Pengguna berhasil masuk ke aplikasi Bakso Lintang.',
    date: '7 Desember 2026',
    time: '08.15 WIB',
    icon: LogOut,
  },
  {
    title: 'Membuka halaman Stok',
    description: 'Pengguna mengakses informasi persediaan.',
    date: '6 Desember 2026',
    time: '13.10 WIB',
    icon: Monitor,
  },
  {
    title: 'Membuka halaman Proyeksi',
    description: 'Pengguna mengakses halaman proyeksi penjualan.',
    date: '6 Desember 2026',
    time: '10.45 WIB',
    icon: Monitor,
  },
];

export default function ProfileForm() {
  const [activeSection, setActiveSection] = useState<Section>('guide');
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [showAllActivities, setShowAllActivities] = useState(false);

  const settings = [
    {
      title: 'Ubah Email',
      description: 'Perbarui alamat email akun',
      icon: Mail,
      action: 'email',
    },
    {
      title: 'Ubah Password',
      description: 'Perbarui kata sandi akun',
      icon: KeyRound,
      action: 'password',
    },
    {
      title: 'Keluar dari Akun',
      description: 'Akhiri sesi penggunaan akun',
      icon: LogOut,
      action: 'logout',
    },
    {
      title: 'Hapus Akun',
      description: 'Penghapusan akun secara permanen',
      icon: Trash2,
      action: 'delete',
    },
  ];

  const visibleActivities = showAllActivities
    ? activities
    : activities.slice(0, 3);

  return (
    <section className="profile-form">
      <div className="profile-tabs">
        <button
          type="button"
          className={activeSection === 'guide' ? 'active' : ''}
          onClick={() => setActiveSection('guide')}
        >
          <BookOpen size={18} />
          Panduan & Aktivitas
        </button>

        <button
          type="button"
          className={activeSection === 'settings' ? 'active' : ''}
          onClick={() => setActiveSection('settings')}
        >
          <Settings size={18} />
          Pengaturan
        </button>
      </div>

      {activeSection === 'guide' && (
        <div className="profile-section-content">
          <div className="profile-section-heading">
            <h2>Panduan & Aktivitas</h2>
            <p>Informasi penggunaan dan keamanan akun Bakso Lintang.</p>
          </div>

          <div className="profile-guide-list">
            <article className="profile-guide-item">
              <div className="profile-guide-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3>Keamanan Akun</h3>
                <p>
                  Jaga kerahasiaan email dan password. Jangan membagikan
                  informasi login kepada orang lain.
                </p>
              </div>
            </article>

            <article className="profile-guide-item">
              <div className="profile-guide-icon">
                <LockKeyhole size={22} />
              </div>
              <div>
                <h3>Pengelolaan Akun</h3>
                <p>
                  Pastikan informasi akun selalu sesuai agar memudahkan
                  pengelolaan akses pengguna.
                </p>
              </div>
            </article>

            <article className="profile-guide-item">
              <div className="profile-guide-icon">
                <Info size={22} />
              </div>
              <div>
                <h3>Informasi Sistem</h3>
                <p>Bakso Lintang — Sistem manajemen operasional.</p>
                <p>Versi aplikasi: Informasi belum tersedia.</p>
              </div>
            </article>
          </div>
        </div>
      )}

      {activeSection === 'settings' && (
        <div className="profile-section-content">
          <div className="profile-section-heading">
            <h2>Pengaturan Akun</h2>
            <p>Kelola informasi dan keamanan akunmu.</p>
          </div>

          <div className="profile-settings-list">
            {settings.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  className="profile-setting-item"
                  key={item.action}
                  onClick={() => setActiveDialog(item.action)}
                >
                  <div className="profile-setting-icon">
                    <Icon size={20} />
                  </div>

                  <div className="profile-setting-text">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>

                  <ChevronRight size={19} />
                </button>
              );
            })}
          </div>

          {/* Riwayat Aktivitas Akun */}
          <div className="profile-activity-section">
            <div className="profile-activity-heading">
              <div>
                <h2>
                  <History size={21} />
                  Riwayat Aktivitas Akun
                </h2>
                <p>Daftar aktivitas penggunaan akun.</p>
              </div>

              <span className="profile-activity-count">
                {activities.length} Aktivitas
              </span>
            </div>

            <div className="profile-activity-notice">
              <Info size={16} />
              <span>
                Data berikut merupakan simulasi tampilan, belum berasal dari
                catatan aktivitas database.
              </span>
            </div>

            <div className="profile-activity-list">
              {visibleActivities.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <article
                    className="profile-activity-item"
                    key={`${activity.title}-${activity.date}-${activity.time}-${index}`}
                  >
                    <div className="profile-activity-icon">
                      <Icon size={19} />
                    </div>

                    <div className="profile-activity-info">
                      <strong>{activity.title}</strong>
                      <p>{activity.description}</p>
                      <span>
                        <Clock3 size={13} />
                        {activity.date} · {activity.time}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {activities.length > 3 && (
              <button
                type="button"
                className="profile-activity-toggle"
                onClick={() =>
                  setShowAllActivities((previous) => !previous)
                }
              >
                {showAllActivities ? 'Tampilkan Lebih Sedikit' : 'Lihat Semua'}
                <ChevronDown
                  size={17}
                  className={showAllActivities ? 'rotated' : ''}
                />
              </button>
            )}
          </div>
        </div>
      )}

      {activeDialog && (
        <div
          className="profile-dialog-overlay"
          onClick={() => setActiveDialog(null)}
        >
          <div
            className="profile-dialog"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <h3>
              {activeDialog === 'email' && 'Konfirmasi Perubahan Email'}
              {activeDialog === 'password' && 'Konfirmasi Password'}
              {activeDialog === 'logout' && 'Konfirmasi Keluar'}
              {activeDialog === 'delete' && 'Konfirmasi Hapus Akun'}
            </h3>

            <p>
              {activeDialog === 'email' &&
                'Masukkan password untuk mengonfirmasi perubahan email.'}
              {activeDialog === 'password' &&
                'Masukkan password saat ini untuk melanjutkan.'}
              {activeDialog === 'logout' &&
                'Masukkan email dan password untuk konfirmasi keluar dari akun.'}
              {activeDialog === 'delete' &&
                'Penghapusan akun bersifat permanen dan tidak dapat dibatalkan. Masukkan email dan password untuk konfirmasi.'}
            </p>

            {(activeDialog === 'logout' ||
              activeDialog === 'delete') && (
              <input
                type="email"
                placeholder="Email akun"
                className="profile-dialog-input"
              />
            )}

            <input
              type="password"
              placeholder="Password"
              className="profile-dialog-input"
            />

            {activeDialog === 'delete' && (
              <p className="profile-dialog-warning">
                Perhatian: fitur penghapusan akun belum terhubung ke backend.
                Tidak ada akun yang akan dihapus melalui formulir ini.
              </p>
            )}

            {activeDialog !== 'delete' && (
              <p className="profile-dialog-note">
                Fitur ini belum terhubung ke layanan backend.
              </p>
            )}

            <div className="profile-dialog-actions">
              <button
                type="button"
                className="profile-button-secondary"
                onClick={() => setActiveDialog(null)}
              >
                Batal
              </button>

              <button
                type="button"
                className="profile-button-primary"
                onClick={() => setActiveDialog(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
