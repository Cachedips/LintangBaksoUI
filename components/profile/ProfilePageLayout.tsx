
'use client';

import { useState } from 'react';
import type { User } from '@/lib/types';
import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import ProfileCard from '@/components/profile/ProfileCard';
import ProfileForm from '@/components/profile/ProfileForm';

interface ProfilePageLayoutProps {
  user: User | null;
}

export default function ProfilePageLayout({
  user,
}: ProfilePageLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="owner-dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="owner-dashboard-main">
        <Header
          title="Profil"
          description="Kelola informasi dan pengaturan akun Bakso Lintang."
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
        />

        <div className="owner-dashboard-content">
          <div className="profile-page">
            <ProfileCard user={user} />
            <ProfileForm />
          </div>
        </div>
      </main>
    </div>
  );
}
