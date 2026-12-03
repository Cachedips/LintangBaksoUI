
import type {
  ApiResponse,
  ApiErrorResponse,
  MarketTrendsData,
} from '@/lib/types';

const TRENDS_ENDPOINT = '/api/trends';

// ==========================================
// GET MARKET TREND INSIGHTS
// ==========================================

export async function getMarketTrends(): Promise<
  ApiResponse<MarketTrendsData>
> {
  const response = await fetch(TRENDS_ENDPOINT, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  const result = (await response.json()) as
    | ApiResponse<MarketTrendsData>
    | ApiErrorResponse;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success
        ? 'Gagal mengambil data market trends.'
        : result.error.message,
    );
  }

  return result;
}
