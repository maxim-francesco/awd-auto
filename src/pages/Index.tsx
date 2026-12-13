"use client"

import Layout from "@/components/layout/Layout"
import Container from "@/components/ui/Container"
import { AnimatedSection, StaggeredGrid, StaggeredItem } from "@/components/ui/animated-section"
import { Button } from "@/components/ui/luxury-button"
import { Link } from "react-router-dom"
import useLatestListings from "@/hooks/useLatestListings"
import useSoldListings from "@/hooks/useSoldListings"
import CarCard from "@/components/CarCard"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle, Shield, Search, Handshake, ShieldCheck } from "lucide-react"
import heroDesktop1400 from '@/assets/hero/volvo-xc40-desktop-1400.webp';
import heroDesktop2021 from '@/assets/hero/volvo-xc40-desktop-2021.webp';
import heroMobile800 from '@/assets/hero/volvo-xc40-mobile-800.webp';
import heroMobile1200 from '@/assets/hero/volvo-xc40-mobile-1200.webp';
import GoogleReviewsSection from '@/components/GoogleReviewsSection';
import { WeeklyPromotionsSection } from '@/components/home/WeeklyPromotionsSection';
import { WeeklyDiscountsSection } from '@/components/home/WeeklyDiscountsSection';
import { usePromotionPricing } from '@/hooks/usePromotionPricing';

const Index = () => {
  const { listings, loading, error } = useLatestListings();
  const { soldListings, loading: soldLoading, error: soldError } = useSoldListings(4);
  const { getPriceForListing } = usePromotionPricing();

  const benefits = [
    {
      icon: Search,
      title: "Istoric Verificat",
      description: "Fiecare mașină din parcul nostru vine cu un istoric de service transparent. Cumpără cu încredere, știind exact trecutul mașinii tale."
    },
    {
      icon: ShieldCheck,
      title: "RAR Efectuat",
      description: "Pentru siguranța ta și un plus de confort, toate mașinile noastre vin cu RAR-ul deja efectuat. Ne asigurăm că fiecare detaliu tehnic este în regulă, oferindu-ți servicii de cea mai înaltă calitate."
    },
    {
      icon: Shield,
      title: "Garanție Inclusă",
      description: "Condu fără griji din prima zi. Fiecare mașină vândută de noi beneficiază de pachetul de garanție de bază PLUS, oferit prin partenerul nostru Defend Insurance."
    },
    {
      icon: Handshake,
      title: "Finanțare Personalizată",
      description: "Oferim soluții de finanțare rapide și flexibile prin partenerii noștri de încredere, adaptate perfect bugetului și nevoilor tale."
    }
  ]

  return (
    <Layout>
      {/* Hero — Volvo XC40 art direction */}
      <section className="relative isolate flex flex-col overflow-hidden bg-[#121418] text-ink-foreground">
        <div aria-hidden="true" className="relative order-2 bg-[#121418] lg:absolute lg:bottom-0 lg:right-0 lg:order-none lg:aspect-[2021/778] lg:w-[72vw]">
          <picture>
            <source
              media="(min-width: 1024px)"
              srcSet={`${heroDesktop1400} 1400w, ${heroDesktop2021} 2021w`}
              sizes="72vw"
            />
            <img
              src={heroMobile1200}
              srcSet={`${heroMobile800} 800w, ${heroMobile1200} 1200w`}
              sizes="100vw"
              width={1200}
              height={624}
              {...{ fetchpriority: "high" }}
              alt="Volvo XC40 alb pe fundal antracit, disponibil la AWD Auto"
              className="awd-hero-media block h-auto w-full select-none lg:absolute lg:inset-0 lg:h-full lg:w-full lg:object-cover"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#121418] to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[28%] bg-gradient-to-r from-[#121418] via-[#121418]/75 to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[18%] bg-gradient-to-b from-[#121418] via-[#121418]/55 to-transparent lg:block" />
          <div className="h-3 bg-[#121418] lg:hidden" />
          <div className="h-8 bg-gradient-to-b from-[#121418] to-background lg:hidden" />
        </div>

        <Container className="relative z-10 order-1 w-full">
          <div className="flex flex-col pt-10 lg:min-h-[480px] lg:justify-center lg:pt-0 xl:min-h-[490px]">
            <AnimatedSection className="w-full pb-9 sm:pb-10 lg:w-[54%] lg:max-w-[640px] lg:pb-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-soft sm:text-xs">
                PARC AUTO · CLUJ-NAPOCA
              </p>
              <h1 className="mt-4 text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground min-[390px]:text-[1.875rem] sm:text-[2rem] md:text-[2.375rem] lg:text-[2.5rem] xl:text-[3.375rem]">
                <span className="block">Cumperi în siguranță.</span>{" "}
                <span className="block">
                  Conduci cu <span className="text-gold-soft">încredere.</span>
                </span>
              </h1>
              <p
                data-testid="hero-description"
                className="mt-5 max-w-[500px] text-balance text-base leading-[1.55] text-ink-secondary sm:text-[1.0625rem] lg:text-[1.125rem] xl:text-[1.25rem]"
              >
                Autoturisme verificate, cu istoric transparent, kilometraj garantat și garanție de până la 36 de luni.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/masini-disponibile"
                  className="btn-gold min-h-[50px] w-full px-6 text-[15px] font-bold text-ink sm:w-auto"
                >
                  Vezi Toate Mașinile Disponibile
                </Link>
                <a
                  href="tel:0752228593"
                  className="btn-outline-light min-h-[50px] w-full px-6 text-[15px] font-semibold sm:w-auto"
                >
                  Suna-ne
                </a>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <WeeklyPromotionsSection />
      <WeeklyDiscountsSection />

      {/* Latest inventory */}
      <section className="bg-background py-16 text-foreground lg:pb-24 lg:pt-20">
        <Container>
          <AnimatedSection className="mb-10 text-center lg:mb-12">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Recent adăugate în stoc
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              [...Array(4)].map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-[0_1px_2px_rgba(16,18,21,0.04)]">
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
              ))
            ) : error ? (
              <div className="col-span-full rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
                <AlertCircle className="mx-auto mb-3 h-8 w-8" />
                <h3 className="text-lg font-bold">Eroare la încărcare</h3>
                <p className="mt-1 text-sm text-red-700/90">Nu am putut prelua ultimele noutăți. Te rugăm să încerci din nou mai târziu.</p>
              </div>
            ) : (
              listings.map(listing => (
                <CarCard
                  key={listing.id}
                  listing={listing}
                  pricing={getPriceForListing(listing)}
                />
              ))
            )}
          </div>

          <AnimatedSection className="mt-10 text-center lg:mt-12">
            <Button asChild variant="outline" size="lg" className="min-h-12 px-6 text-[15px] font-semibold">
              <Link to="/masini-disponibile">Vezi Tot Stocul</Link>
            </Button>
          </AnimatedSection>
        </Container>
      </section>

      {/* Sold portfolio */}
      <section className="border-y border-white/[0.08] bg-ink-deep py-16 text-ink-foreground lg:py-24">
        <Container>
          <AnimatedSection className="mb-10 text-center lg:mb-12">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink-foreground sm:text-4xl">
              Ultimele Vândute
            </h2>
          </AnimatedSection>

          {soldLoading && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141619] shadow-[0_20px_50px_-32px_rgba(0,0,0,0.9)]">
                  <Skeleton className="aspect-[16/10] w-full bg-white/[0.06]" />
                  <div className="space-y-4 p-5">
                    <Skeleton className="h-5 w-4/5 bg-white/[0.08]" />
                    <Skeleton className="h-4 w-3/5 bg-white/[0.08]" />
                    <Skeleton className="h-9 w-1/2 bg-white/[0.08]" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {soldError && (
            <div className="rounded-2xl border border-red-800/40 bg-red-950/30 p-6 text-center text-red-300">
              <AlertCircle className="mx-auto mb-3 h-8 w-8" />
              <h3 className="text-lg font-bold">Eroare la încărcare</h3>
              <p className="mt-1 text-sm">Nu am putut prelua ultimele mașini vândute.</p>
            </div>
          )}

          {!soldLoading && !soldError && soldListings.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.03] p-8 text-center">
              <p className="text-base text-ink-muted">Nu sunt mașini vândute de afișat momentan.</p>
            </div>
          )}

          {soldListings.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {soldListings.map((listing) => (
                <CarCard key={listing.id} listing={{ ...listing, status: 'SOLD' }} tone="dark" />
              ))}
            </div>
          )}

          <AnimatedSection className="mt-10 text-center lg:mt-12">
            <Button asChild variant="outline-light" size="lg" className="min-h-12 px-6 text-[15px] font-semibold">
              <Link to="/masini-vandute">Vezi toate vândute</Link>
            </Button>
          </AnimatedSection>
        </Container>
      </section>

      <GoogleReviewsSection />

      {/* Benefits */}
      <section className="border-t border-border/70 bg-background py-16 text-foreground lg:py-20">
        <Container>
          <AnimatedSection className="mb-9 max-w-3xl text-center sm:mx-auto lg:mb-11">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Promisiunea Noastră: Pasiune și Încredere
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              La AWD Auto, fiecare mașină este mai mult decât un produs. Este o promisiune a calității, siguranței și transparenței pe care o oferim fiecărui client.
            </p>
          </AnimatedSection>

          <StaggeredGrid className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <StaggeredItem key={benefit.title}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-4 transition-colors duration-300 hover:border-gold/40 sm:p-6">
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-gold/20 bg-gold/10 text-gold-contrast sm:h-11 sm:w-11">
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-foreground sm:text-base">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </StaggeredItem>
            ))}
          </StaggeredGrid>
        </Container>
      </section>
    </Layout>
  );
};

export default Index;
