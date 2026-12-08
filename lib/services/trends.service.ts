
import { apiRequestWithMeta } from '@/lib/api';
import type { ApiRequestResult } from '@/lib/api';
import type { MarketTrendsData } from '@/lib/types';

const TRENDS_ENDPOINT = '/api/trends';

/**
 * Mengambil data market trends beserta metadata response.
 * GET /api/trends
 */
export async function getMarketTrends(): Promise<
  ApiRequestResult<MarketTrendsData>
> {
  return apiRequestWithMeta<MarketTrendsData>(TRENDS_ENDPOINT, {
    method: 'GET',
    cache: 'no-store',
  });
}
