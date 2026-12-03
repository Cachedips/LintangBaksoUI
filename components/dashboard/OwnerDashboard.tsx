
'use client';

import { useState } from 'react';

import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import DashboardFilters from '@/components/dashboard/DashboardFilters';
import SalesSummary from '@/components/dashboard/SalesSummary';
import DailySalesChart from '@/components/dashboard/DailySalesChart';
import CategorySalesChart from '@/components/dashboard/CategorySalesChart';
import PaymentMethodChart from '@/components/dashboard/PaymentMethodChart';
import SalesChannelChart from '@/components/dashboard/SalesChannelChart';
import AIExecutiveSummary from '@/components/dashboard/AIExecutiveSummary';
import MenuForecastSection from '@/components/dashboard/MenuForecastSection';
import SmartShoppingSection from '@/components/dashboard/SmartShoppingSection';
import MarketTrendSection from '@/components/dashboard/MarketTrendSection';
import MenuPreparationTable from '@/components/dashboard/MenuPreparationTable';

export default function OwnerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="owner-dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="owner-dashboard-main">
        <Header onMenuClick={toggleSidebar} />

        <div className="owner-dashboard-content">
          <DashboardFilters />

          <SalesSummary />

          <div className="owner-dashboard-grid owner-dashboard-grid--three">
            <div className="owner-dashboard-grid-item owner-dashboard-span-two">
              <DailySalesChart />
            </div>

            <div className="owner-dashboard-grid-item">
              <AIExecutiveSummary data={null} />
            </div>
          </div>

          <div className="owner-dashboard-grid owner-dashboard-grid--three">
            <CategorySalesChart />
            <PaymentMethodChart />
            <SalesChannelChart />
          </div>

          <MenuForecastSection />

          <div className="owner-dashboard-grid owner-dashboard-grid--two">
            <SmartShoppingSection />
            <MenuPreparationTable />
          </div>

          <MarketTrendSection />
        </div>
      </main>
    </div>
  );
}
