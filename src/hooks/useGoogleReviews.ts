import { useState, useEffect } from 'react';

// Define the structure of a single Google Review for UI consumption
export interface GoogleReview {
  author_name: string;
  profile_photo_url: string;
  rating: number;
  relative_time_description: string;
  text: string;
  author_url?: string;
}

// Define the structure for the overall place details
export interface PlaceDetails {
  reviews: GoogleReview[];
  rating: number;
  user_ratings_total: number;
  name?: string;
}

// The API key is read from an environment variable
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

// Helper to load Google Maps bootstrap loader safely
const loadGoogleMapsBootstrap = (apiKey: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && (window as any).google?.maps?.importLibrary) {
      resolve();
      return;
    }

    // Google Maps JS API Dynamic Bootstrap Loader (modern Places API New support)
    ((g: Record<string, any>) => {
      let h: any;
      let a: HTMLScriptElement;
      let k: string;
      const p = 'The Google Maps JavaScript API';
      const c = 'google';
      const l = 'importLibrary';
      const q = '__ib__';
      const m = document;
      let b: any = window;
      b = b[c] || (b[c] = {});
      const d = b.maps || (b.maps = {});
      const r = new Set();
      const e = new URLSearchParams();
      const u = () =>
        h ||
        (h = new Promise(async (f, n) => {
          a = m.createElement('script');
          e.set('libraries', [...r] + '');
          for (k in g) {
            e.set(k.replace(/[A-Z]/g, (t: string) => '_' + t[0].toLowerCase()), g[k]);
          }
          e.set('callback', c + '.maps.' + q);
          a.src = 'https://maps.' + c + 'apis.com/maps/api/js?' + e;
          d[q] = f;
          a.onerror = () => (h = n(Error(p + ' could not load.')));
          a.nonce = (m.querySelector('script[nonce]') as HTMLScriptElement)?.nonce || '';
          m.head.append(a);
        }));
      d[l]
        ? console.warn(p + ' only loads once. Ignoring:', g)
        : (d[l] = (f: any, ...n: any[]) => r.add(f) && u().then(() => d[l](f, ...n)));
    })({
      key: apiKey,
      v: 'weekly',
      language: 'ro',
    });

    resolve();
  });
};

// Custom hook to fetch Google Reviews using modern Google Maps Place class
const useGoogleReviews = (placeId: string) => {
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [placeDetails, setPlaceDetails] = useState<PlaceDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    if (!API_KEY) {
      setError('Google Maps API key is missing.');
      setLoading(false);
      return;
    }

    const fetchPlaceReviews = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Initialize bootstrap loader
        await loadGoogleMapsBootstrap(API_KEY);

        // 2. Dynamically import modern places library
        const { Place } = (await (window as any).google.maps.importLibrary('places')) as any;

        // 3. Create modern Place instance
        const place = new Place({
          id: placeId,
          requestedLanguage: 'ro',
        });

        // 4. Fetch modern fields (Places API New)
        await place.fetchFields({
          fields: ['displayName', 'rating', 'userRatingCount', 'reviews'],
        });

        if (!isMounted) return;

        // 5. Map modern review data to frontend format
        const rawReviews: any[] = place.reviews || [];
        const mappedReviews: GoogleReview[] = rawReviews.map((rev) => {
          const attribution = rev.authorAttribution;
          return {
            author_name: attribution?.displayName || rev.author_name || 'Client Google',
            profile_photo_url:
              attribution?.photoURI || attribution?.photoUri || rev.profile_photo_url || '',
            rating: typeof rev.rating === 'number' ? rev.rating : 0,
            relative_time_description:
              rev.relativePublishTimeDescription || rev.relative_time_description || '',
            text: typeof rev.text === 'string' ? rev.text : rev.text?.text || '',
            author_url: attribution?.uri || rev.author_url || '',
          };
        });

        const rating = typeof place.rating === 'number' ? place.rating : 0;
        const totalRatings =
          typeof place.userRatingCount === 'number'
            ? place.userRatingCount
            : place.user_ratings_total || 0;

        setReviews(mappedReviews);
        setPlaceDetails({
          reviews: mappedReviews,
          rating,
          user_ratings_total: totalRatings,
          name: place.displayName || '',
        });
        setLoading(false);
      } catch (err: any) {
        if (!isMounted) return;
        const msg = err?.message || 'Eroare necunoscută la preluarea recenziilor Google.';
        console.error('Failed to fetch reviews via Google Place class:', err);
        setError(msg);
        setLoading(false);
      }
    };

    fetchPlaceReviews();

    return () => {
      isMounted = false;
    };
  }, [placeId]);

  return { reviews, placeDetails, loading, error };
};

export default useGoogleReviews;
