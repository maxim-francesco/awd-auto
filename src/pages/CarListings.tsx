"use client"

import { useCallback, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import Layout from "@/components/layout/Layout"
import CarCard from "@/components/CarCard"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import useListings, { APIListing } from "@/hooks/useListings"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle } from "lucide-react"
import Container from "@/components/ui/Container"
import { StockFilters, DesktopFilterSidebar, useStockFacets } from "@/components/StockFilters"
import { FilterState, getAttributeValueById } from "@/lib/attributes"
import { Button } from "@/components/ui/luxury-button"
import { usePromotionPricing } from "@/hooks/usePromotionPricing"

const CarListings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { listings: allListings, loading, error } = useListings();
  const { getPriceForListing } = usePromotionPricing();
  const getEffectivePrice = useCallback(
    (listing: APIListing) => getPriceForListing(listing).effectivePrice,
    [getPriceForListing],
  );

  // 1. Parse FilterState from useSearchParams
  const filters: FilterState = useMemo(() => {
    return {
      marca: searchParams.get("marca") ? searchParams.get("marca")!.split(",").filter(Boolean) : [],
      model: searchParams.get("model") ? searchParams.get("model")!.split(",").filter(Boolean) : [],
      combustibil: searchParams.get("combustibil") ? searchParams.get("combustibil")!.split(",").filter(Boolean) : [],
      cutie: searchParams.get("cutie") ? searchParams.get("cutie")!.split(",").filter(Boolean) : [],
      caroserie: searchParams.get("caroserie") ? searchParams.get("caroserie")!.split(",").filter(Boolean) : [],
      tva: searchParams.get("tva") ? searchParams.get("tva")!.split(",").filter(Boolean) : [],
      an_min: searchParams.get("an_min") || "",
      an_max: searchParams.get("an_max") || "",
      pret_min: searchParams.get("pret_min") || "",
      pret_max: searchParams.get("pret_max") || "",
      km_min: searchParams.get("km_min") || "",
      km_max: searchParams.get("km_max") || "",
      q: searchParams.get("q") || "",
    };
  }, [searchParams]);

  const sortOption = searchParams.get("sort") || "newest";

  // 2. Call useStockFacets ONCE
  const facets = useStockFacets(allListings, filters, getEffectivePrice);

  // 3. Client-side Sort of filteredListings
  const sortedFilteredListings = useMemo(() => {
    const list = [...facets.filteredListings];
    if (sortOption === "price_asc") {
      list.sort((a, b) => (getEffectivePrice(a) ?? 0) - (getEffectivePrice(b) ?? 0));
    } else if (sortOption === "price_desc") {
      list.sort((a, b) => (getEffectivePrice(b) ?? 0) - (getEffectivePrice(a) ?? 0));
    } else if (sortOption === "mileage_asc") {
      list.sort((a, b) => {
        const kmA = getAttributeValueById(a, ["attr:mileage"], ["kilometraj", "rulaj"]);
        const kmB = getAttributeValueById(b, ["attr:mileage"], ["kilometraj", "rulaj"]);
        const numA = typeof kmA === "number" ? kmA : (typeof kmA === "string" ? parseInt(kmA, 10) : 0);
        const numB = typeof kmB === "number" ? kmB : (typeof kmB === "string" ? parseInt(kmB, 10) : 0);
        return numA - numB;
      });
    } else if (sortOption === "mileage_desc") {
      list.sort((a, b) => {
        const kmA = getAttributeValueById(a, ["attr:mileage"], ["kilometraj", "rulaj"]);
        const kmB = getAttributeValueById(b, ["attr:mileage"], ["kilometraj", "rulaj"]);
        const numA = typeof kmA === "number" ? kmA : (typeof kmA === "string" ? parseInt(kmA, 10) : 0);
        const numB = typeof kmB === "number" ? kmB : (typeof kmB === "string" ? parseInt(kmB, 10) : 0);
        return numB - numA;
      });
    } else {
      // "newest"
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return list;
  }, [facets.filteredListings, sortOption, getEffectivePrice]);

  // 4. Filter change handler updating searchParams
  const handleFilterChange = (newFilters: FilterState) => {
    const params = new URLSearchParams(searchParams);

    const setOrDelete = (key: string, val: string | string[]) => {
      if (Array.isArray(val)) {
        if (val.length > 0) params.set(key, val.join(","));
        else params.delete(key);
      } else {
        if (val && val.trim()) params.set(key, val.trim());
        else params.delete(key);
      }
    };

    setOrDelete("marca", newFilters.marca);
    setOrDelete("model", newFilters.model);
    setOrDelete("combustibil", newFilters.combustibil);
    setOrDelete("cutie", newFilters.cutie);
    setOrDelete("caroserie", newFilters.caroserie);
    setOrDelete("tva", newFilters.tva);
    setOrDelete("an_min", newFilters.an_min);
    setOrDelete("an_max", newFilters.an_max);
    setOrDelete("pret_min", newFilters.pret_min);
    setOrDelete("pret_max", newFilters.pret_max);
    setOrDelete("km_min", newFilters.km_min);
    setOrDelete("km_max", newFilters.km_max);
    setOrDelete("q", newFilters.q);

    setSearchParams(params, { replace: true });
  };

  const handleSortChange = (newSort: string) => {
    const params = new URLSearchParams(searchParams);
    if (newSort && newSort !== "newest") {
      params.set("sort", newSort);
    } else {
      params.delete("sort");
    }
    setSearchParams(params, { replace: true });
  };

  const clearAllFilters = () => {
    const params = new URLSearchParams();
    if (sortOption && sortOption !== "newest") {
      params.set("sort", sortOption);
    }
    setSearchParams(params, { replace: true });
  };

  const renderListings = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white">
              <Skeleton className="aspect-[16/10] w-full bg-muted" />
              <div className="space-y-4 p-5">
                <Skeleton className="h-5 w-4/5 bg-muted" />
                <Skeleton className="h-4 w-3/5 bg-muted" />
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Skeleton className="h-3.5 w-full bg-muted" />
                  <Skeleton className="h-3.5 w-full bg-muted" />
                  <Skeleton className="h-3.5 w-full bg-muted" />
                  <Skeleton className="h-3.5 w-full bg-muted" />
                </div>
                <Skeleton className="h-9 w-1/2 bg-muted" />
                <Skeleton className="h-11 w-full rounded-lg bg-muted" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
          <AlertCircle className="mx-auto mb-3 h-9 w-9" />
          <h3 className="text-lg font-bold">A apărut o eroare</h3>
          <p className="mt-1 text-sm">Nu am putut încărca anunțurile. Te rugăm să încerci din nou mai târziu.</p>
        </div>
      );
    }

    if (sortedFilteredListings.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center">
          <h3 className="text-lg font-bold text-foreground">Nicio mașină găsită</h3>
          <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Niciun autoturism nu corespunde filtrelor selectate. Încearcă să elimini din filtre sau să cauți altceva.
          </p>
          <Button onClick={clearAllFilters} variant="outline" className="mt-5 min-h-[44px] px-6">
            Șterge tot
          </Button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        {sortedFilteredListings.map((listing: APIListing) => (
          <CarCard
            key={listing.id}
            listing={listing}
            pricing={getPriceForListing(listing)}
          />
        ))}
      </div>
    );
  };

  return (
    <Layout>
      {/* Compact dark editorial intro */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-ink-deep text-ink-foreground">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(ellipse_at_right,rgba(217,172,70,0.12),transparent_65%)] lg:block" />
        <Container className="relative">
          <div className="max-w-5xl py-9 sm:py-11 lg:py-12">
            <h1 className="text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-ink-foreground sm:text-[2rem] lg:text-[2.25rem]">
              Găsește mașina potrivită în stocul nostru
            </h1>
            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Folosește filtrele de mai jos pentru a explora oferta noastră completă de autoturisme rulate.
            </p>
          </div>
        </Container>
      </section>

      {/* Catalog & filters on the warm porcelain surface */}
      <section className="bg-background py-8 text-foreground lg:py-12">
        <Container>
          <StockFilters
            facets={facets}
            filters={filters}
            onFilterChange={handleFilterChange}
            filteredCount={facets.filteredListings.length}
            totalCount={allListings.length}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-8">
            <DesktopFilterSidebar
              facets={facets}
              filters={filters}
              onFilterChange={handleFilterChange}
              filteredCount={facets.filteredListings.length}
              totalCount={allListings.length}
            />

            <main className="min-w-0 lg:col-span-3">
              {/* Results count and sort */}
              <AnimatedSection className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="text-[14.5px] text-muted-foreground">
                  {!loading && (
                    <span>
                      Afișare <strong className="font-bold text-foreground">{facets.filteredListings.length}</strong> din{" "}
                      <strong className="font-bold text-foreground">{allListings.length}</strong> mașini
                    </span>
                  )}
                </div>

                <Select value={sortOption} onValueChange={handleSortChange}>
                  <SelectTrigger className="min-h-[44px] w-full bg-white border-[#DFDDD6] text-foreground sm:w-52">
                    <SelectValue placeholder="Sortează după" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#DFDDD6]">
                    <SelectItem value="newest">Cele mai noi</SelectItem>
                    <SelectItem value="price_asc">Preț crescător</SelectItem>
                    <SelectItem value="price_desc">Preț descrescător</SelectItem>
                    <SelectItem value="mileage_asc">Kilometraj crescător</SelectItem>
                    <SelectItem value="mileage_desc">Kilometraj descrescător</SelectItem>
                  </SelectContent>
                </Select>
              </AnimatedSection>

              {renderListings()}
            </main>
          </div>
        </Container>
      </section>
    </Layout>
  );
};

export default CarListings;
