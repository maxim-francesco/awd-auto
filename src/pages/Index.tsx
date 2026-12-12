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
import heroBg from '@/assets/logos/herocar.jpg';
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
      {/* Hero — restored 1:1 from main */}
      <section
        className="awd-original-hero relative bg-cover bg-center py-24 md:py-32"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <style>{`
          .awd-original-hero {
            --primary: 43 59% 59%;
          }
          .awd-original-hero h1 {
            font-family: 'Poppins', sans-serif;
            letter-spacing: -0.025em;
          }
          .awd-original-hero .awd-original-hero-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            white-space: nowrap;
            border-radius: 12px;
            border: 0 solid rgb(44, 49, 58);
            padding: 16px 40px;
            font-family: sans-serif;
            font-size: 18px;
            font-weight: 600;
            line-height: 28px;
            color: rgb(0, 0, 0);
            background-image: linear-gradient(to right, rgb(212, 177, 89), rgb(212, 177, 89));
            transition: all 0.3s;
          }
          .awd-original-hero .awd-original-hero-button:hover {
            background-image: linear-gradient(to right, hsl(43 62% 66%), hsl(43 62% 66%));
            box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
            transform: scale(1.05);
          }
          .awd-original-hero .awd-original-hero-button-outline {
            border-width: 2px;
            border-style: solid;
            border-color: rgb(212, 177, 89);
            color: rgb(212, 177, 89);
            background-image: none;
          }
          .awd-original-hero .awd-original-hero-button-outline:hover {
            background-color: rgb(212, 177, 89);
            background-image: none;
            color: rgb(0, 0, 0);
            box-shadow: none;
            transform: none;
          }
          .awd-original-hero .awd-original-hero-button:focus-visible {
            outline: 2px solid rgb(212, 177, 89);
            outline-offset: 2px;
            box-shadow: 0 0 0 2px rgb(20, 22, 26);
          }
          .awd-original-hero .awd-original-hero-button:not(.awd-original-hero-button-outline):focus-visible:hover {
            box-shadow: 0 0 0 2px rgb(20, 22, 26), 0 25px 50px -12px rgb(0 0 0 / 0.25);
          }
        `}</style>

        <div className="absolute inset-0 bg-black/60"></div>

        <Container className="relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <h1 className="font-luxury text-4xl md:text-5xl font-bold leading-relaxed max-w-3xl mx-auto mb-8 bg-gradient-to-r from-primary to-ink-foreground text-transparent bg-clip-text drop-shadow-md">
              Explorează oferta parcului nostru auto. Toate vehiculele sunt verificate și disponibile pentru test drive.
            </h1>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/masini-disponibile" className="awd-original-hero-button">
                Vezi Toate Mașinile Disponibile
              </Link>
              <a href="tel:0752228593" className="awd-original-hero-button awd-original-hero-button-outline">
                Suna-ne
              </a>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <WeeklyPromotionsSection />
      <WeeklyDiscountsSection />

      {/* Latest inventory */}
      <section className="bg-background py-16 text-foreground lg:py-24">
        <Container>
          <AnimatedSection className="mb-10 text-center lg:mb-12">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Ultimele Noutăți în Stoc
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
