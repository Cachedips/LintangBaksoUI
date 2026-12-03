
import type {
  ApiResponse,
  ApiErrorResponse,
  ForecastingData,
} from '@/lib/types';

const FORECASTING_ENDPOINT = '/api/forecasting';

// ==========================================
// GET DATA FORECASTING
// ==========================================

export async function getForecasting(): Promise<
  ApiResponse<ForecastingData>
> {
  const response = await fetch(FORECASTING_ENDPOINT, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  const result = (await response.json()) as
    | ApiResponse<ForecastingData>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal mengambil data forecasting.'
        : result.error.message,
    );
  }

  return result;
}
