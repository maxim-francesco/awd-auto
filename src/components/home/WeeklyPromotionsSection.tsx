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
  PromotionListing,
  useWeeklyPromotions,
  WeeklyPromotion,
} from "@/hooks/useWeeklyPromotions";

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

function toSpecValue(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return "N/A";
  const text = String(value).trim();
  return text.length > 0 ? text : "N/A";
}

function getMileage(listing: PromotionListing): number | null {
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

function getVehicleSpecs(listing: PromotionListing): VehicleSpec[] {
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

function PromotionCard({
  promotion,
  featured = false,
}: {
  promotion: WeeklyPromotion;
  featured?: boolean;
}) {
  const { listing } = promotion;
  const [imageFailed, setImageFailed] = useState(false);
  const title = listing.title?.trim() || "Vehicul disponibil";
  const imageUrl = imageFailed ? undefined : listing.images?.[0]?.url;
  const specs = getVehicleSpecs(listing);
  const detailPath = `/masini-disponibile/${listing.id}`;

  return (
    <article
      data-testid="weekly-promotion-card"
      className={cn(
        "group overflow-hidden rounded-2xl border border-white/10 bg-ink text-white",
        featured
          ? "shadow-[0_28px_70px_-38px_rgba(16,18,21,0.85)]"
          : "flex h-full flex-col shadow-[0_20px_50px_-32px_rgba(16,18,21,0.8)] transition-colors duration-300 hover:border-gold/35",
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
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
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Oferta săptămânii
          </span>

          <h3
            className={cn(
              "mt-3 break-words font-bold leading-snug tracking-[-0.02em] text-white",
              featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-[1.35rem]",
            )}
          >
            {title}
          </h3>

          <dl
            className={cn(
              "mt-5 grid grid-cols-2 gap-x-5 gap-y-3.5 border-y border-white/[0.09] py-4",
              featured ? "sm:grid-cols-4 md:grid-cols-2" : "",
            )}
          >
            {specs.map(({ label, value, icon: Icon }) => (
              <div key={label} className="min-w-0">
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1 break-words text-[14px] font-semibold text-white/90">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className={cn(
              "border-white/[0.09]",
              featured ? "mt-5" : "mt-auto pt-5",
            )}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-soft">
              Preț în stoc
            </p>
            <p className="mt-1 text-[1.7rem] font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[1.9rem]">
              {formatPrice(listing.price)}
            </p>

            <Button
              asChild
              size="lg"
              className="mt-5 min-h-11 w-full px-5 text-[14px]"
            >
              <Link
                to={detailPath}
                state={{ listing }}
                data-testid="weekly-promotion-cta"
                className="inline-flex items-center justify-center gap-2"
              >
                Vezi detaliile mașinii
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WeeklyPromotionsSection() {
  const { promotions } = useWeeklyPromotions();

  // Loading, empty and failure all render nothing so the original homepage
  // keeps its layout and no empty heading or reserved space is introduced.
  if (promotions.length === 0) return null;

  const isSingle = promotions.length === 1;
  const multipleGridClass =
    promotions.length === 2
      ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
      : promotions.length === 3
        ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3"
        : promotions.length === 4
          ? "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-4"
          : "grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3";

  return (
    <section
      id="oferta-saptamanii"
      aria-labelledby="weekly-promotions-heading"
      data-testid="weekly-promotions-section"
      className="border-y border-[#E4E1D8] bg-background py-10 text-foreground sm:py-12 lg:py-14"
    >
      <Container>
        <div className="mb-6 text-center sm:mb-8">
          <h2
            id="weekly-promotions-heading"
            className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-3xl lg:text-4xl"
          >
            Oferta săptămânii
          </h2>
          <div className="mx-auto mt-3 h-px w-12 bg-gold" aria-hidden="true" />
        </div>

        {isSingle ? (
          <div className="mx-auto max-w-6xl">
            <PromotionCard promotion={promotions[0]} featured />
          </div>
        ) : (
          <div className={multipleGridClass}>
            {promotions.map((promotion) => (
              <PromotionCard key={promotion.listing.id} promotion={promotion} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
