'use client';

import { useCallback, useEffect, useState } from 'react';
import type { InventoryItem } from '@/lib/types';
import { getInventory } from '@/lib/services/inventory.service';
import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import StockStatus from '@/components/inventory/StockStatus';
import StockTable from '@/components/inventory/StockTable';
import StockInputForm from '@/components/inventory/StockInputForm';

export default function InventoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [ingredients, setIngredients] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadInventory = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');

      const response = await getInventory();
      setIngredients(response);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal mengambil data inventaris.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadInventory();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadInventory]);

  return (
    <div className="owner-dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="owner-dashboard-main">
        <Header
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
        />

        <div className="owner-dashboard-content inventory-page">
          <header className="inventory-heading">
            <div>
              <h1>Inventaris Bahan Baku</h1>
              <p>
                Pantau persediaan dan catat stok fisik bahan baku Bakso Lintang.
              </p>
            </div>
          </header>

          {isLoading ? (
            <div className="inventory-feedback">
              Memuat data inventaris...
            </div>
          ) : errorMessage ? (
            <div className="inventory-error">
              <p>{errorMessage}</p>
              <button
                type="button"
                onClick={() => void loadInventory()}
              >
                Coba Lagi
              </button>
            </div>
          ) : (
            <div className="inventory-content">
              <StockStatus ingredients={ingredients} />
              <StockTable ingredients={ingredients} />
              <StockInputForm
                ingredients={ingredients}
                onSuccess={() => void loadInventory()}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
