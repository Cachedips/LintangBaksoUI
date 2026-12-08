
'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, AlertCircle, RefreshCw } from 'lucide-react';

import type { ShoppingItemDetail } from '@/lib/types';
import { getShoppingItemDetail } from '@/lib/services/shopping.service';
import IngredientDetail from '@/components/shopping/IngredientDetail';
import { shoppingPreviewDetails } from '@/lib/mocks/shopping-preview';

const isPreviewMode =
  process.env.NEXT_PUBLIC_SHOPPING_PREVIEW === 'true';

function ShoppingDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const itemId = params.id;

  const [detail, setDetail] = useState<ShoppingItemDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadDetail = useCallback(async () => {
    if (!itemId) {
      setErrorMessage('ID item belanja tidak ditemukan.');
      setIsLoading(false);
      return;
    }

    if (isPreviewMode) {
      const previewDetail = shoppingPreviewDetails[itemId];

      if (!previewDetail) {
        setErrorMessage('Data preview bahan baku tidak ditemukan.');
        setDetail(null);
      } else {
        setDetail(previewDetail);
        setErrorMessage('');
      }

      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage('');

      const response = await getShoppingItemDetail(itemId);
      setDetail(response);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal mengambil detail bahan baku.',
      );
    } finally {
      setIsLoading(false);
    }
  }, [itemId]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadDetail();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadDetail]);

  return (
    <main className="shopping-detail-page">
      <div className="shopping-detail-header">
        <button
          type="button"
          onClick={() => router.push('/shopping')}
          className="shopping-back-button"
        >
          <ArrowLeft size={18} />
          <span>Kembali ke Smart Belanja</span>
        </button>

        <div className="shopping-detail-heading">
          <div>
            <p className="shopping-detail-eyebrow">SMART PURCHASING</p>
            <h1>Detail Belanja</h1>
            <p>
              Informasi kebutuhan bahan baku dan sumber perhitungannya.
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="shopping-detail-feedback">
          <RefreshCw size={22} className="animate-spin" />
          <p>Memuat detail bahan baku...</p>
        </div>
      ) : errorMessage ? (
        <div className="shopping-detail-error">
          <AlertCircle size={22} />
          <div>
            <h2>Gagal memuat detail</h2>
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={() => void loadDetail()}
            >
              <RefreshCw size={15} />
              Coba Lagi
            </button>
          </div>
        </div>
      ) : detail ? (
        <IngredientDetail data={detail} />
      ) : null}
    </main>
  );
}

export default function ShoppingDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="shopping-detail-page">
          <div className="shopping-detail-feedback">
            <RefreshCw size={22} className="animate-spin" />
            <p>Memuat halaman detail belanja...</p>
          </div>
        </main>
      }
    >
      <ShoppingDetailContent />
    </Suspense>
  );
}
