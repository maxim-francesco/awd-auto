import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { API_BASE_URL, BUSINESS_ID } from "@/config/apiConfig";
import type { APIListing } from "@/lib/attributes";
import {
  deduplicateActivePromotions,
  isCompatiblePublicVehicle,
  isPromotionActive,
  parsePublicPromotionV2,
  resolveEffectivePrice,
  type PriceResolution,
  type PublicPromotionV2,
} from "@/services/promotionPricing";

export const PROMOTION_REFRESH_MS = 60_000;
export const EXPIRY_CHECK_MS = 30_000;

export interface PromotionListingEntry {
  listing: APIListing;
  promotion: PublicPromotionV2;
  pricing: PriceResolution;
}

interface PromotionSnapshot {
  entries: PromotionListingEntry[];
  contractVersion: 1 | 2;
}

interface LegacyPublicPromotion {
  listingId: string;
  type: string;
  startsAt: string;
  endsAt: string;
}

const isLegacyPublicPromotion = (
  value: unknown,
): value is LegacyPublicPromotion => {
  if (!value || typeof value !== "object") return false;
  const promotion = value as Record<string, unknown>;
  return (
    typeof promotion.listingId === "string" &&
    promotion.listingId.trim().length > 0 &&
    typeof promotion.type === "string" &&
    typeof promotion.startsAt === "string" &&
    typeof promotion.endsAt === "string"
  );
};

const requestJson = async (url: string): Promise<unknown> => {
  const response = await fetch(url, {
    headers: { accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Public promotions request failed with ${response.status}`);
  }

  return response.json();
};

/**
 * Fetches the public v2 contract. The response must be a bare array; anything
 * else is a contract failure so the caller can fall back to offers-only v1.
 * Invalid individual discounts are dropped without hiding valid offers.
 */
const getPublicPromotionsV2 = async (): Promise<PublicPromotionV2[]> => {
  const payload = await requestJson(
    `${API_BASE_URL}/api/public/promotions/v2?businessId=${encodeURIComponent(BUSINESS_ID)}&_=${Date.now()}`,
  );

  if (!Array.isArray(payload)) {
    throw new Error("Invalid public promotions v2 response.");
  }

  const parsed = payload
    .map(parsePublicPromotionV2)
    .filter((promotion): promotion is PublicPromotionV2 => promotion !== null);

  if (payload.length > 0 && parsed.length === 0) {
    throw new Error("No valid promotions in public promotions v2 response.");
  }

  return parsed;
};

/**
 * Legacy endpoint used only for Weekly Offers when v2 is unavailable. It can
 * never produce a discount and keeps the compatibility path intentionally small.
 */
const getPublicPromotions = async (): Promise<LegacyPublicPromotion[]> => {
  const payload = await requestJson(
    `${API_BASE_URL}/api/public/promotions?businessId=${encodeURIComponent(BUSINESS_ID)}&_=${Date.now()}`,
  );

  return Array.isArray(payload) ? payload.filter(isLegacyPublicPromotion) : [];
};

/**
 * Resolves a promoted vehicle through the public detail endpoint and verifies
 * tenant ownership, availability, and the public AWD vehicle category. The
 * listingId from a promotion is never trusted on its own.
 */
const getPromotionListing = async (
  listingId: string,
): Promise<APIListing | null> => {
  try {
    const listing = (await requestJson(
      `${API_BASE_URL}/api/public/listings/${encodeURIComponent(listingId)}?businessId=${encodeURIComponent(BUSINESS_ID)}`,
    )) as APIListing;

    if (!listing || listing.id !== listingId) return null;
    if (listing.businessId !== BUSINESS_ID) return null;
    if (String(listing.status || "").toUpperCase() !== "AVAILABLE") return null;
    if (!isCompatiblePublicVehicle(listing)) return null;

    return listing;
  } catch {
    return null;
  }
};

const toLegacyOffer = (
  promotion: LegacyPublicPromotion,
): PublicPromotionV2 | null => {
  if (promotion.type !== "WEEKLY_OFFER") return null;
  return parsePublicPromotionV2({
    listingId: promotion.listingId,
    type: "WEEKLY_OFFER",
    promotionalPrice: null,
    referencePrice: null,
    referencePeriodStart: null,
    referencePeriodEnd: null,
    referenceCoverageDays: null,
    currency: "EUR",
    startsAt: promotion.startsAt,
    endsAt: promotion.endsAt,
  });
};

async function fetchPromotionsWithListings(): Promise<PromotionSnapshot> {
  let promotions: PublicPromotionV2[] = [];
  let contractVersion: 1 | 2 = 2;

  try {
    promotions = await getPublicPromotionsV2();
  } catch {
    // Compatibility path: v1 only ever yields Weekly Offers. A discount is
    // never synthesized from this response and stale v2 discount data is not
    // retained after this fallback succeeds.
    contractVersion = 1;
    const legacy = await getPublicPromotions();
    promotions = legacy
      .map(toLegacyOffer)
      .filter((promotion): promotion is PublicPromotionV2 => promotion !== null);
  }

  const fetchedAt = Date.now();
  const activePromotions = deduplicateActivePromotions(promotions, fetchedAt);

  const resolved = await Promise.all(
    activePromotions.map(async (promotion) => {
      const listing = await getPromotionListing(promotion.listingId);
      if (!listing) return null;

      const pricing = resolveEffectivePrice(listing, promotion, fetchedAt);
      if (promotion.type === "WEEKLY_DISCOUNT" && !pricing.isDiscounted) {
        return null;
      }

      return { listing, promotion, pricing };
    }),
  );

  return {
    entries: resolved.filter(
      (entry): entry is PromotionListingEntry => entry !== null,
    ),
    contractVersion,
  };
}

/**
 * Shared public promotion state for every website surface. React Query keeps a
 * single 60 second cache across homepage, inventory and vehicle detail, while
 * focus refetches and a 30 second local clock guard handle expiry.
 */
export function usePromotionPricing() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), EXPIRY_CHECK_MS);
    return () => window.clearInterval(timer);
  }, []);

  const query = useQuery<PromotionSnapshot>({
    queryKey: ["public-promotions", "awd-auto", BUSINESS_ID],
    queryFn: fetchPromotionsWithListings,
    staleTime: PROMOTION_REFRESH_MS,
    refetchInterval: PROMOTION_REFRESH_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  // An authoritative failure must never keep an old discount on screen, even
  // though React Query retains the previous successful payload internally.
  const activeEntries = useMemo(() => {
    if (query.isError || !query.data) return [];

    return query.data.entries
      .map((entry) => ({
        ...entry,
        pricing: resolveEffectivePrice(entry.listing, entry.promotion, now),
      }))
      .filter(
        (entry) =>
          isPromotionActive(entry.promotion, now) &&
          (entry.promotion.type === "WEEKLY_OFFER" || entry.pricing.isDiscounted),
      );
  }, [query.data, query.isError, now]);

  const promotionByListingId = useMemo(() => {
    const map = new Map<string, PublicPromotionV2>();
    for (const entry of activeEntries) {
      map.set(entry.listing.id, entry.promotion);
    }
    return map;
  }, [activeEntries]);

  const offers = useMemo(
    () => activeEntries.filter((entry) => entry.promotion.type === "WEEKLY_OFFER"),
    [activeEntries],
  );

  const discounts = useMemo(
    () => activeEntries.filter((entry) => entry.pricing.isDiscounted),
    [activeEntries],
  );

  const getPriceForListing = useCallback(
    (listing: APIListing): PriceResolution =>
      resolveEffectivePrice(listing, promotionByListingId.get(listing.id), now),
    [promotionByListingId, now],
  );

  return {
    offers,
    discounts,
    getPriceForListing,
    isLoading: query.isPending,
    isError: query.isError,
    isFallback: query.data?.contractVersion === 1,
  };
}
