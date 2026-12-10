import { useState, useEffect } from 'react';
import { API_BASE_URL, BUSINESS_ID, VEHICLE_CATEGORY_ID } from '@/config/apiConfig';
import type { APIListing } from '@/lib/attributes';

const useLatestListings = () => {
  const [listings, setListings] = useState<APIListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchLatestListings = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          businessId: BUSINESS_ID,
          categoryId: VEHICLE_CATEGORY_ID,
          sortBy: 'newest',
          limit: '4',
        });

        const response = await fetch(
          `${API_BASE_URL}/api/public/listings/search?${params.toString()}`,
        );

        if (!response.ok) {
          throw new Error(`Network response was not ok (${response.status})`);
        }

        const result = (await response.json()) as { data?: unknown };
        if (!Array.isArray(result.data)) {
          throw new Error('Unexpected latest listings response.');
        }

        if (!cancelled) setListings(result.data as APIListing[]);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e : new Error(String(e)));
        console.error('Failed to fetch latest listings:', e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchLatestListings();

    return () => {
      cancelled = true;
    };
  }, []);

  return { listings, loading, error };
};

export default useLatestListings;
