import {
  BUSINESS_ID,
  PUBLIC_VEHICLE_CATEGORY_ID,
  PUBLIC_VEHICLE_CATEGORY_NAME,
} from "@/config/apiConfig";
import type { APIListing } from "@/lib/attributes";

export type PublicPromotionType = "WEEKLY_OFFER" | "WEEKLY_DISCOUNT";

/**
 * Public v2 promotion contract. The backend is the only source of promotional
 * prices and reference periods; the website never reconstructs either one.
 */
export interface PublicPromotionV2 {
  listingId: string;
  type: PublicPromotionType;
  promotionalPrice: number | null;
  referencePrice: number | null;
  referencePeriodStart: string | null;
  referencePeriodEnd: string | null;
  referenceCoverageDays: number | null;
  currency: string;
  startsAt: string;
  endsAt: string;
}

export interface PriceResolution {
  standardPrice: number | null;
  effectivePrice: number | null;
  promotion: PublicPromotionV2 | null;
  promotionType: PublicPromotionType | null;
  isDiscounted: boolean;
  referencePrice: number | null;
  referencePeriodStart: string | null;
  referencePeriodEnd: string | null;
  referenceCoverageDays: number | null;
  savingAmount: number | null;
  savingPercent: number | null;
}

const isPositivePrice = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

// The backend serializes dates with toISOString(). Requiring that canonical
// shape also lets us reject impossible calendar dates: Date.parse normalizes
// "2026-02-31" to 3 March instead of failing.
const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

const parseDate = (value: unknown): number | null => {
  if (typeof value !== "string" || !ISO_DATE_TIME.test(value)) return null;
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return null;
  return new Date(timestamp).toISOString().slice(0, 19) === value.slice(0, 19)
    ? timestamp
    : null;
};

const isOptionalDate = (value: unknown): boolean =>
  value === null || value === undefined || parseDate(value) !== null;

const isOptionalPositiveInteger = (value: unknown): boolean =>
  value === null ||
  value === undefined ||
  (typeof value === "number" && Number.isInteger(value) && value > 0);

export const isPromotionActive = (
  promotion: PublicPromotionV2,
  now = Date.now(),
): boolean => {
  const startsAt = parseDate(promotion.startsAt);
  const endsAt = parseDate(promotion.endsAt);
  return startsAt !== null && endsAt !== null && endsAt > startsAt && startsAt <= now && endsAt > now;
};

/**
 * The public listing serializer identifies every AWD vehicle with the
 * canonical public category. A promotion is only allowed to affect a listing
 * that matches this dealership's public vehicle category.
 */
export const isCompatiblePublicVehicle = (listing: APIListing): boolean => {
  const categoryName = listing.category?.name?.trim().toLowerCase();
  return (
    listing.categoryId === PUBLIC_VEHICLE_CATEGORY_ID ||
    categoryName === PUBLIC_VEHICLE_CATEGORY_NAME
  );
};

/**
 * A discount may only be displayed when the backend supplied every piece of
 * reference evidence needed to explain it. Missing or malformed evidence makes
 * the discount ineligible; it is never replaced with a fabricated old price.
 */
export const hasCompleteDiscountReference = (
  promotion: PublicPromotionV2,
): boolean => {
  if (promotion.type !== "WEEKLY_DISCOUNT") return false;
  if (!isPositivePrice(promotion.promotionalPrice)) return false;
  if (!isPositivePrice(promotion.referencePrice)) return false;
  if (promotion.promotionalPrice >= promotion.referencePrice) return false;
  if (promotion.currency !== "EUR") return false;

  const periodStart = parseDate(promotion.referencePeriodStart);
  const periodEnd = parseDate(promotion.referencePeriodEnd);
  if (periodStart === null || periodEnd === null || periodEnd < periodStart) {
    return false;
  }

  return isOptionalPositiveInteger(promotion.referenceCoverageDays);
};

/**
 * Validates one v2 entry without trusting its shape. Invalid discounts are
 * dropped individually so a malformed reference cannot suppress valid offers.
 */
export function parsePublicPromotionV2(
  value: unknown,
): PublicPromotionV2 | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;

  const listingId =
    typeof candidate.listingId === "string" ? candidate.listingId.trim() : "";
  if (!listingId) return null;

  const type = candidate.type;
  if (type !== "WEEKLY_OFFER" && type !== "WEEKLY_DISCOUNT") return null;

  const startsAt = parseDate(candidate.startsAt);
  const endsAt = parseDate(candidate.endsAt);
  if (startsAt === null || endsAt === null || endsAt <= startsAt) return null;

  if (typeof candidate.currency !== "string" || candidate.currency.trim() === "") {
    return null;
  }

  const promotion: PublicPromotionV2 = {
    listingId,
    type,
    promotionalPrice: isPositivePrice(candidate.promotionalPrice)
      ? candidate.promotionalPrice
      : null,
    referencePrice: isPositivePrice(candidate.referencePrice)
      ? candidate.referencePrice
      : null,
    referencePeriodStart:
      typeof candidate.referencePeriodStart === "string"
        ? candidate.referencePeriodStart
        : null,
    referencePeriodEnd:
      typeof candidate.referencePeriodEnd === "string"
        ? candidate.referencePeriodEnd
        : null,
    referenceCoverageDays:
      typeof candidate.referenceCoverageDays === "number"
        ? candidate.referenceCoverageDays
        : null,
    currency: candidate.currency,
    startsAt: candidate.startsAt as string,
    endsAt: candidate.endsAt as string,
  };

  if (
    !isOptionalDate(candidate.referencePeriodStart) ||
    !isOptionalDate(candidate.referencePeriodEnd) ||
    !isOptionalPositiveInteger(candidate.referenceCoverageDays)
  ) {
    return null;
  }

  if (type === "WEEKLY_DISCOUNT" && !hasCompleteDiscountReference(promotion)) {
    return null;
  }

  return promotion;
}

/**
 * Defensive deduplication for the backend invariant "one current promotion per
 * vehicle". Keeping the entry with the later end date mirrors the accepted
 * Weekly Offer behaviour and prevents duplicate cards.
 */
export function deduplicateActivePromotions(
  promotions: PublicPromotionV2[],
  now = Date.now(),
): PublicPromotionV2[] {
  const byListingId = new Map<string, PublicPromotionV2>();

  for (const promotion of promotions) {
    if (!isPromotionActive(promotion, now)) continue;
    const existing = byListingId.get(promotion.listingId);
    if (!existing || parseDate(promotion.endsAt)! > parseDate(existing.endsAt)!) {
      byListingId.set(promotion.listingId, promotion);
    }
  }

  return Array.from(byListingId.values());
}

const standardResolution = (standardPrice: number | null): PriceResolution => ({
  standardPrice,
  effectivePrice: standardPrice,
  promotion: null,
  promotionType: null,
  isDiscounted: false,
  referencePrice: null,
  referencePeriodStart: null,
  referencePeriodEnd: null,
  referenceCoverageDays: null,
  savingAmount: null,
  savingPercent: null,
});

/**
 * Single authoritative display-price resolver.
 *
 * - The standard listing price is always preserved independently.
 * - An offer never changes the displayed stock price.
 * - A discount changes it only when the backend reference is complete, valid,
 *   in its active window, below the standard price, and belongs to an owned,
 *   available AWD vehicle in the public vehicle category.
 */
export function resolveEffectivePrice(
  listing: APIListing,
  promotion: PublicPromotionV2 | null | undefined,
  now = Date.now(),
): PriceResolution {
  const standardPrice = isPositivePrice(listing.price) ? listing.price : null;
  const fallback = standardResolution(standardPrice);

  if (!promotion || !isPromotionActive(promotion, now)) return fallback;

  if (listing.businessId !== BUSINESS_ID) return fallback;
  if (String(listing.status || "").toUpperCase() !== "AVAILABLE") return fallback;
  if (!isCompatiblePublicVehicle(listing)) return fallback;

  if (promotion.type === "WEEKLY_OFFER") {
    return {
      ...fallback,
      promotion,
      promotionType: "WEEKLY_OFFER",
    };
  }

  if (!hasCompleteDiscountReference(promotion)) return fallback;
  if (standardPrice === null) return fallback;

  const promotionalPrice = promotion.promotionalPrice as number;
  const referencePrice = promotion.referencePrice as number;

  // The backend enforces this too. Keeping the guard here prevents a stale or
  // malformed payload from advertising a discount above the current stock price.
  if (promotionalPrice >= standardPrice) return fallback;

  const savingAmount = referencePrice - promotionalPrice;

  return {
    standardPrice,
    effectivePrice: promotionalPrice,
    promotion,
    promotionType: "WEEKLY_DISCOUNT",
    isDiscounted: true,
    referencePrice,
    referencePeriodStart: promotion.referencePeriodStart,
    referencePeriodEnd: promotion.referencePeriodEnd,
    referenceCoverageDays: promotion.referenceCoverageDays,
    savingAmount,
    savingPercent: (savingAmount / referencePrice) * 100,
  };
}
