
'use client';

import { useCallback, useEffect, useState } from 'react';

import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import ShoppingList from '@/components/shopping/ShoppingList';

import type { ShoppingListData } from '@/lib/types';
import { getShoppingList } from '@/lib/services/shopping.service';
import { shoppingPreviewList } from '@/lib/mocks/shopping-preview';

const isPreviewMode =
  process.env.NEXT_PUBLIC_SHOPPING_PREVIEW === 'true';

export default function ShoppingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [shoppingData, setShoppingData] =
    useState<ShoppingListData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadShoppingList = useCallback(async () => {
    if (isPreviewMode) {
      setShoppingData(shoppingPreviewList);
      setErrorMessage('');
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage('');

      const response = await getShoppingList();
      setShoppingData(response);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal mengambil daftar belanja.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadShoppingList();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadShoppingList]);

  return (
    <div className="owner-dashboard shopping-dashboard">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="owner-dashboard-main">
        <Header
          title="Smart Belanja"
          description="Kelola kebutuhan pembelian bahan baku Bakso Lintang"
          onMenuClick={() =>
            setSidebarOpen((previous) => !previous)
          }
        />

        <div className="owner-dashboard-content shopping-page">
          {isPreviewMode && (
            <div className="shopping-preview-notice">
              Mode Preview Aktif — data yang ditampilkan merupakan
              data simulasi, bukan data aktual.
            </div>
          )}

          {isLoading ? (
            <div className="shopping-feedback">
              Memuat daftar belanja...
            </div>
          ) : errorMessage ? (
            <div className="shopping-error">
              <p>{errorMessage}</p>
              <button
                type="button"
                onClick={() => void loadShoppingList()}
              >
                Coba Lagi
              </button>
            </div>
          ) : shoppingData ? (
            <>
              {shoppingData.isStockFallbackZero && (
                <div className="shopping-warning">
                  <p className="shopping-warning-title">
                    Perhatian: Data stok menggunakan fallback nol.
                  </p>
                  <p>
                    Periksa kembali stok inventaris sebelum melakukan
                    pembelian bahan baku.
                  </p>
                </div>
              )}

              <ShoppingList
                data={shoppingData}
                previewMode={isPreviewMode}
                onSuccess={() => void loadShoppingList()}
              />
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}
