import type { APIListing } from "@/lib/attributes";
import {
  usePromotionPricing,
  type PromotionListingEntry,
} from "@/hooks/usePromotionPricing";

export type PromotionListing = APIListing;
export type WeeklyPromotion = PromotionListingEntry;

/**
 * Backward-compatible offer-only view for the accepted Weekly Offer section.
 * New website code uses usePromotionPricing directly so both promotion types
 * share one cache and one effective-price resolver.
 */
export function useWeeklyPromotions() {
  const state = usePromotionPricing();
  return {
    promotions: state.offers,
    isLoading: state.isLoading,
    isError: state.isError,
  };
}
