"use client"

import { Link } from "react-router-dom"
import { Calendar, Fuel, Gauge, Settings, ArrowRight } from "lucide-react"
import { APIListing, getAttributeValueById } from "@/lib/attributes"
import { cn } from "@/lib/utils"
import type { PriceResolution } from "@/services/promotionPricing"

interface CarCardProps {
  listing: APIListing;
  tone?: 'light' | 'dark';
  pricing?: PriceResolution;
}

// Neutral placeholder SVG when a listing genuinely has no photos
const PLACEHOLDER_IMAGE = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22500%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20500%22%20fill%3D%22%2316181C%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23101215%22%2F%3E%3Cpath%20d%3D%22M260%20270l40-60h160l40%2060H260zm-30%2030c0-11%209-20%2020-20s20%209%2020%2020-9%2020-20%2020-20-9-20-20zm260%200c0-11%209-20%2020-20s20%209%2020%2020-9%2020-20%2020-20-9-20-20z%22%20fill%3D%22%23858A91%22%20opacity%3D%220.4%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2268%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23858A91%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22600%22%3EFotografie%20indisponibil%C4%83%3C%2Ftext%3E%3C%2Fsvg%3E";

const CarCard = ({ listing, tone = 'light', pricing }: CarCardProps) => {
  const isSold = listing.status === 'SOLD';
  const isDarkTone = tone === 'dark';

  const yearVal = getAttributeValueById(listing, ["attr:year"], ["an"]);
  const year = yearVal !== null && yearVal !== undefined ? String(yearVal) : null;

  const kmVal = getAttributeValueById(listing, ["attr:mileage"], ["kilometraj", "rulaj"]);
  const mileageNum = typeof kmVal === "number" ? kmVal : (typeof kmVal === "string" ? parseInt(kmVal, 10) : null);
  const mileage = mileageNum !== null && !isNaN(mileageNum) ? mileageNum.toLocaleString() : null;

  const fuelVal = getAttributeValueById(listing, ["attr:fuelType"], ["combustibil"]);
  const fuelType = fuelVal !== null && fuelVal !== undefined ? String(fuelVal) : null;

  const transVal = getAttributeValueById(listing, ["attr:gearbox", "attr:transmission"], ["cutie de viteze", "transmisie"]);
  const transmission = transVal !== null && transVal !== undefined ? String(transVal) : null;

  const vatVal = getAttributeValueById(listing, ["attr:vatDeductible"], ["tva deductibil"]);
  const isVatDeductible = vatVal === true || String(vatVal).toLowerCase() === "true";

  // Use the real photo from listing.images array (matching baseline behavior)
  const mainPhoto = (listing.images && listing.images.length > 0 && listing.images[0]?.url)
    ? listing.images[0].url
    : PLACEHOLDER_IMAGE;

  const effectivePrice = pricing?.effectivePrice ?? listing.price;
  const isDiscounted = Boolean(pricing?.isDiscounted);
  const referencePrice = isDiscounted ? pricing?.referencePrice ?? null : null;
  const priceVal =
    typeof effectivePrice === "number" && Number.isFinite(effectivePrice) && effectivePrice > 0
      ? `€${effectivePrice.toLocaleString("ro-RO")}`
      : "Preț la cerere";

  return (
    <div className={cn(
      "group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300",
      isDarkTone
        ? "border-white/[0.09] bg-[#141619] text-ink-foreground shadow-[0_20px_50px_-32px_rgba(0,0,0,0.9)]"
        : "border-[#E4E1D8] bg-white shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-30px_rgba(16,18,21,0.32)]",
      !isSold && !isDarkTone && "hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_22px_48px_-26px_rgba(16,18,21,0.32)]",
      !isSold && isDarkTone && "hover:-translate-y-1 hover:border-gold/40",
      isSold && "hover:border-gold/25"
    )}>
      {/* Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-raised">
        <img
          src={mainPhoto}
          alt={listing.title + ' de vânzare la AWD Auto'}
          className={cn(
            "h-full w-full object-cover transition-transform duration-700",
            !isSold && "group-hover:scale-[1.035]",
            isSold && "grayscale"
          )}
          loading="lazy"
        />

        {isVatDeductible && !isSold && (
          <span className="absolute right-3 top-3 z-10 rounded-md bg-gold px-2 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink shadow-sm">
            TVA Deductibil
          </span>
        )}

        {isDiscounted && !isSold && (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-ink/90 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-gold-soft shadow-sm backdrop-blur-sm">
            Reducere
          </span>
        )}

        {isSold && (
          <span className="absolute bottom-3 left-3 inline-flex items-center rounded-md border border-black/5 bg-[#F5F4F0]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-deep shadow-sm">
            Vândut
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div>
          {!isSold ? (
            <Link to={`/masini-disponibile/${listing.id}`} state={{ listing }} className="block">
              <h3 className={cn(
                "text-[1.18rem] font-bold leading-snug transition-colors sm:text-[1.08rem] lg:text-[1.1rem]",
                isDarkTone ? "text-ink-foreground group-hover:text-gold" : "text-foreground group-hover:text-gold-contrast"
              )}>
                {listing.title}
              </h3>
            </Link>
          ) : (
            <h3 className={cn(
              "text-[1.18rem] font-bold leading-snug sm:text-[1.08rem] lg:text-[1.1rem]",
              isDarkTone ? "text-ink-secondary" : "text-muted-foreground"
            )}>
              {listing.title}
            </h3>
          )}

          {!isSold && (
            <div className={cn(
              "mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t pt-4 text-[15px] sm:text-[14px] lg:text-[14.5px]",
              isDarkTone ? "border-white/[0.08] text-ink-muted" : "border-[#ECEAE3] text-muted-foreground"
            )}>
              <div className="flex min-w-0 items-center gap-2">
                <Gauge className={cn("h-4 w-4 shrink-0", isDarkTone ? "text-gold/80" : "text-gold-contrast/75")} />
                <span className="truncate">{mileage ? `${mileage} km` : "N/A"}</span>
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <Calendar className={cn("h-4 w-4 shrink-0", isDarkTone ? "text-gold/80" : "text-gold-contrast/75")} />
                <span className="truncate">{year || "N/A"}</span>
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <Fuel className={cn("h-4 w-4 shrink-0", isDarkTone ? "text-gold/80" : "text-gold-contrast/75")} />
                <span className="truncate">{fuelType || "N/A"}</span>
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <Settings className={cn("h-4 w-4 shrink-0", isDarkTone ? "text-gold/80" : "text-gold-contrast/75")} />
                <span className="truncate">{transmission || "N/A"}</span>
              </div>
            </div>
          )}
        </div>

        {/* Price & CTA */}
        <div className="mt-auto pt-5">
          <div className={cn(
            "flex items-baseline justify-between gap-3 border-t pt-4",
            isDarkTone ? "border-white/[0.08]" : "border-[#ECEAE3]"
          )}>
            <div className="min-w-0">
              {isDiscounted && !isSold && (
                <p className={cn(
                  "mb-1 text-[10px] font-bold uppercase tracking-[0.12em]",
                  isDarkTone ? "text-gold-soft" : "text-gold-contrast"
                )}>
                  Preț promoțional
                </p>
              )}
              <span
                data-testid="car-card-price"
                className={cn(
                  "block text-[1.65rem] font-extrabold leading-none tracking-[-0.04em]",
                  isSold && isDarkTone && "text-ink-secondary",
                  isSold && !isDarkTone && "text-foreground/65",
                  !isSold && isDarkTone && "text-ink-foreground",
                  !isSold && !isDarkTone && "text-foreground"
                )}
              >
                {priceVal}
              </span>
              {referencePrice !== null && (
                <p
                  data-testid="car-card-reference-price"
                  className={cn(
                    "mt-1.5 text-[12px]",
                    isDarkTone ? "text-ink-muted" : "text-muted-foreground"
                  )}
                >
                  Preț anterior:{" "}
                  <span className="font-medium line-through">
                    €{referencePrice.toLocaleString("ro-RO")}
                  </span>
                </p>
              )}
            </div>
          </div>

          {!isSold ? (
            <Link
              to={`/masini-disponibile/${listing.id}`}
              state={{ listing }}
              className={cn(
                "mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-semibold transition-colors",
                isDarkTone
                  ? "bg-gold text-ink hover:brightness-105"
                  : "bg-ink text-ink-foreground hover:bg-ink-deep"
              )}
            >
              <span>Vezi Detalii</span>
              <ArrowRight className={cn("h-4 w-4", isDarkTone ? "text-ink/70" : "text-gold")} />
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className={cn(
                "mt-4 flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-lg px-4 text-[14px] font-semibold opacity-50",
                isDarkTone ? "bg-gold text-ink" : "bg-ink text-ink-foreground"
              )}
            >
              Vândut
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarCard;
