import { useState, useEffect } from 'react';
import { API_BASE_URL, BUSINESS_ID, VEHICLE_CATEGORY_ID } from '@/config/apiConfig';
import type { APIListing } from '@/lib/attributes';

export type { APIListing } from '@/lib/attributes';

// Interfață pentru obiectul de paginare returnat de API
export interface PaginationData {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// The catalog is filtered and sorted client-side, so the hook must load the
// complete inventory. Requests stay bounded: 100 per page and a hard ceiling of
// 20 pages. If a dealership ever exceeds that, the hook fails loudly instead of
// silently handing a partial catalog to filters and price sorting.
const LISTINGS_PAGE_SIZE = 100;
const LISTINGS_MAX_PAGES = 20;

interface ListingsSearchResponse {
  data?: unknown;
  pagination?: {
    total?: unknown;
    page?: unknown;
    limit?: unknown;
    totalPages?: unknown;
  };
}

const toPositiveInteger = (value: unknown, fallback: number): number => {
  const parsed = typeof value === 'number' ? value : parseInt(String(value), 10);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
};

const useListings = () => {
  const [listings, setListings] = useState<APIListing[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchListings = async () => {
      try {
        setLoading(true);
        setError(null);

        const byId = new Map<string, APIListing>();
        let page = 1;
        let total = 0;
        let totalPages = 1;

        do {
          const params = new URLSearchParams({
            businessId: BUSINESS_ID,
            categoryId: VEHICLE_CATEGORY_ID,
            limit: String(LISTINGS_PAGE_SIZE),
            page: String(page),
            sortBy: 'newest',
          });

          const response = await fetch(
            `${API_BASE_URL}/api/public/listings/search?${params.toString()}`,
          );

          if (!response.ok) {
            throw new Error(`Network response was not ok (${response.status})`);
          }

          const result = (await response.json()) as ListingsSearchResponse;
          if (!result || !Array.isArray(result.data)) {
            throw new Error('Unexpected inventory response.');
          }

          for (const listing of result.data as APIListing[]) {
            if (listing && typeof listing.id === 'string' && listing.id) {
              byId.set(listing.id, listing);
            }
          }

          total = toPositiveInteger(result.pagination?.total, byId.size);
          totalPages = toPositiveInteger(result.pagination?.totalPages, 1);

          if (totalPages > LISTINGS_MAX_PAGES && page === 1) {
            throw new Error(
              `Inventory exposes ${total} listings, above the supported ${LISTINGS_PAGE_SIZE * LISTINGS_MAX_PAGES}. Refusing to filter a partial catalog.`,
            );
          }

          page += 1;
        } while (page <= totalPages && page <= LISTINGS_MAX_PAGES);

        if (cancelled) return;

        setListings(Array.from(byId.values()));
        setPagination({
          total,
          page: 1,
          limit: LISTINGS_PAGE_SIZE,
          totalPages,
        });
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e : new Error(String(e)));
        console.error('Failed to fetch listings:', e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchListings();

    return () => {
      cancelled = true;
    };
  }, []);

  return { listings, pagination, loading, error };
};

export default useListings;
