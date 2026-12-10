// Centralized API base. Reads VITE_API_URL (root, no /api/public), falls back to production.
export const API_BASE_URL: string =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://saas-platform-backend-1.onrender.com';

const configuredBusinessId = (import.meta.env.VITE_BUSINESS_ID as string | undefined)?.trim();

// Production keeps the AWD Auto business id. The optional override exists only
// so the isolated review environment can point at a synthetic dealership.
export const BUSINESS_ID = configuredBusinessId || "cmg5ligro0175s52cn0jimm7s";

// Public serialization values every promotion-eligible vehicle must match.
export const PUBLIC_VEHICLE_CATEGORY_ID = "legacy-vehicule";
export const PUBLIC_VEHICLE_CATEGORY_NAME = "vehicule";

const configuredCategoryId = (import.meta.env.VITE_VEHICLE_CATEGORY_ID as string | undefined)?.trim();

// Category used when querying inventory. Production keeps the established AWD
// category; the override exists only for isolated review environments.
export const VEHICLE_CATEGORY_ID =
  configuredCategoryId || "cmg5m9pkm017bs52coh75y43d";

