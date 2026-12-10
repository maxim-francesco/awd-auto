import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Car,
  Fuel,
  Gauge,
  Settings2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/luxury-button";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { getAttributeValueById } from "@/lib/attributes";
import {
  type PromotionListingEntry,
  usePromotionPricing,
} from "@/hooks/usePromotionPricing";

type VehicleSpec = {
  label: string;
  value: string;
  icon: LucideIcon;
};

function formatPrice(price: number | null | undefined): string {
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return "Preț la cerere";
  }
  return `€${price.toLocaleString("ro-RO")}`;
}

function formatReferenceDate(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("ro-RO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Bucharest",
  });
}

function toSpecValue(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return "N/A";
  const text = String(value).trim();
  return text.length > 0 ? text : "N/A";
}

function getMileage(listing: PromotionListingEntry["listing"]): number | null {
  const attributeValue = getAttributeValueById(
    listing,
    ["attr:mileage"],
    ["kilometraj", "rulaj"],
  );

  if (typeof attributeValue === "number" && Number.isFinite(attributeValue) && attributeValue >= 0) {
    return attributeValue;
  }

  if (typeof attributeValue === "string" && attributeValue.trim().length > 0) {
    const digits = attributeValue.replace(/[^\d]/g, "");
    const parsed = digits.length > 0 ? Number(digits) : NaN;
    if (Number.isFinite(parsed)) return parsed;
  }

  if (typeof listing.mileage === "number" && Number.isFinite(listing.mileage) && listing.mileage >= 0) {
    return listing.mileage;
  }

  return null;
}

function getVehicleSpecs(listing: PromotionListingEntry["listing"]): VehicleSpec[] {
  const mileage = getMileage(listing);
  const year = getAttributeValueById(listing, ["attr:year"], ["an"]);
  const fuel = getAttributeValueById(listing, ["attr:fuelType"], ["combustibil"]);
  const gearbox = getAttributeValueById(
    listing,
    ["attr:gearbox", "attr:transmission"],
    ["cutie de viteze", "transmisie"],
  );

  return [
    {
      label: "Kilometraj",
      value: mileage === null ? "N/A" : `${mileage.toLocaleString("ro-RO")} km`,
      icon: Gauge,
    },
    {
      label: "An",
      value: toSpecValue(year),
      icon: Calendar,
    },
    {
      label: "Combustibil",
      value: toSpecValue(fuel),
      icon: Fuel,
    },
    {
      label: "Cutie de viteze",
      value: toSpecValue(gearbox),
      icon: Settings2,
    },
  ];
}

function DiscountCard({
  entry,
  featured = false,
}: {
  entry: PromotionListingEntry;
  featured?: boolean;
}) {
  const { listing, pricing } = entry;
  const [imageFailed, setImageFailed] = useState(false);
  const title = listing.title?.trim() || "Vehicul disponibil";
  const imageUrl = imageFailed ? undefined : listing.images?.[0]?.url;
  const specs = getVehicleSpecs(listing);
  const detailPath = `/masini-disponibile/${listing.id}`;

  const referenceStart = formatReferenceDate(pricing.referencePeriodStart);
  const referenceEnd = formatReferenceDate(pricing.referencePeriodEnd);
  const coverageDays = pricing.referenceCoverageDays;
  const referencePeriodLabel =
    referenceStart && referenceEnd
      ? `Preț de referință conform perioadei ${referenceStart} – ${referenceEnd}${
          coverageDays ? ` (${coverageDays} zile)` : ""
        }`
      : null;

  return (
    <article
      data-testid="weekly-discount-card"
      className={cn(
        "group overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-30px_rgba(16,18,21,0.32)]",
        featured
          ? ""
          : "flex h-full flex-col transition-colors duration-300 hover:border-gold/45",
      )}
    >
      <div
        className={cn(
          featured
            ? "grid md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
            : "flex h-full flex-col",
        )}
      >
        <Link
          to={detailPath}
          state={{ listing }}
          aria-label={`Vezi detaliile pentru ${title}`}
          className={cn(
            "relative block overflow-hidden bg-ink-raised",
            featured
              ? "aspect-[16/10] md:aspect-auto md:min-h-[360px]"
              : "aspect-[16/10]",
          )}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${title} disponibil la AWD Auto`}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-ink-muted">
              <Car className="h-11 w-11 stroke-[1.5] text-gold/70" aria-hidden="true" />
              <span className="text-xs font-medium">Fotografie indisponibilă</span>
            </div>
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
            aria-hidden="true"
          />
        </Link>

        <div
          className={cn(
            "flex flex-col",
            featured
              ? "justify-center p-5 sm:p-6 md:p-8 lg:p-9"
              : "flex-1 p-5 sm:p-6",
          )}
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-contrast">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Reducere săptămânală
          </span>

          <h3
            className={cn(
              "mt-3 break-words font-bold leading-snug tracking-[-0.02em] text-foreground",
              featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-[1.35rem]",
            )}
          >
            {title}
          </h3>

          <dl
            className={cn(
              "mt-5 grid grid-cols-2 gap-x-5 gap-y-3.5 border-y border-[#ECEAE3] py-4",
              featured ? "sm:grid-cols-4 md:grid-cols-2" : "",
            )}
          >
            {specs.map(({ label, value, icon: Icon }) => (
              <div key={label} className="min-w-0">
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-gold-contrast/75" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1 break-words text-[14px] font-semibold text-foreground/90">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className={cn(
              "border-[#ECEAE3]",
              featured ? "mt-5" : "mt-auto pt-5",
            )}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-contrast">
              Preț promoțional
            </p>
            <p
              data-testid="weekly-discount-price"
              className="mt-1 text-[1.7rem] font-extrabold leading-none tracking-[-0.04em] text-foreground sm:text-[1.9rem]"
            >
              {formatPrice(pricing.effectivePrice)}
            </p>

            {pricing.referencePrice !== null && (
              <p
                data-testid="weekly-discount-reference"
                className="mt-2 text-[13.5px] text-muted-foreground"
              >
                Preț anterior:{" "}
                <span className="font-semibold line-through">
                  {formatPrice(pricing.referencePrice)}
                </span>
              </p>
            )}

            {pricing.savingAmount !== null && pricing.savingAmount > 0 && (
              <p className="mt-1 text-[13px] font-semibold text-gold-contrast">
                Economisești {formatPrice(pricing.savingAmount)}
                {typeof pricing.savingPercent === "number" &&
                Number.isFinite(pricing.savingPercent)
                  ? ` (${Math.round(pricing.savingPercent)}%)`
                  : ""}
              </p>
            )}

            {referencePeriodLabel && (
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                {referencePeriodLabel}
              </p>
            )}

            <Button
              asChild
              size="lg"
              className="mt-5 min-h-11 w-full px-5 text-[14px]"
            >
              <Link
                to={detailPath}
                state={{ listing }}
                data-testid="weekly-discount-cta"
                className="inline-flex items-center justify-center gap-2"
              >
                Vezi oferta
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WeeklyDiscountsSection() {
  const { discounts } = usePromotionPricing();

  // Loading, empty and failure all render nothing so the original homepage
  // keeps its layout and no empty heading or reserved space is introduced.
  if (discounts.length === 0) return null;

  const isSingle = discounts.length === 1;
  const multipleGridClass =
    discounts.length === 2
      ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
      : discounts.length === 3
        ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3"
        : discounts.length === 4
          ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-4"
          : "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3";

  return (
    <section
      id="reducerea-saptamanii"
      aria-labelledby="weekly-discounts-heading"
      data-testid="weekly-discounts-section"
      className="border-y border-[#E4E1D8] bg-background py-10 text-foreground sm:py-12 lg:py-14"
    >
      <Container>
        <div className="mb-6 text-center sm:mb-8">
          <h2
            id="weekly-discounts-heading"
            className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-3xl lg:text-4xl"
          >
            Reducerea săptămânii
          </h2>
          <div className="mx-auto mt-3 h-px w-12 bg-gold" aria-hidden="true" />
        </div>

        {isSingle ? (
          <div className="mx-auto max-w-6xl">
            <DiscountCard entry={discounts[0]} featured />
          </div>
        ) : (
          <div className={multipleGridClass}>
            {discounts.map((entry) => (
              <DiscountCard key={entry.listing.id} entry={entry} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
