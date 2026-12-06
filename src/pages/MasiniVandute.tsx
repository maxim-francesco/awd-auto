"use client"

import Layout from "@/components/layout/Layout"
import Container from "@/components/ui/Container"
import useSoldListings from "@/hooks/useSoldListings"
import CarCard from "@/components/CarCard"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle } from "lucide-react"

const MasiniVandute = () => {
  const { soldListings, loading, error } = useSoldListings()

  return (
    <Layout>
      {/* Compact dark editorial intro */}
      <section className="border-b border-white/[0.08] bg-ink-deep text-ink-foreground">
        <Container>
          <div className="mx-auto max-w-3xl py-10 text-center sm:py-12 lg:py-14">
            <h1 className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground sm:text-4xl lg:text-[2.65rem]">
              Mașini Vândute
            </h1>
          </div>
        </Container>
      </section>

      {/* Dark photographic portfolio */}
      <section className="bg-ink-deep py-10 text-ink-foreground lg:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {loading ? (
              [...Array(8)].map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141619]">
                  <Skeleton className="aspect-[16/10] w-full bg-white/[0.06]" />
                  <div className="space-y-4 p-5">
                    <Skeleton className="h-5 w-4/5 bg-white/[0.08]" />
                    <Skeleton className="h-4 w-3/5 bg-white/[0.08]" />
                    <Skeleton className="h-9 w-1/2 bg-white/[0.08]" />
                    <Skeleton className="h-3 w-2/5 bg-white/[0.08]" />
                  </div>
                </div>
              ))
            ) : error ? (
              <div className="col-span-full rounded-2xl border border-red-800/40 bg-red-950/30 p-8 text-center text-red-300">
                <AlertCircle className="mx-auto mb-3 h-9 w-9" />
                <h3 className="text-lg font-bold">Eroare la încărcare</h3>
                <p className="mt-1 text-sm">Nu am putut prelua mașinile vândute. Te rugăm să încerci din nou mai târziu.</p>
              </div>
            ) : soldListings.length > 0 ? (
              soldListings.map(listing => (
                <CarCard key={listing.id} listing={{...listing, status: 'SOLD'}} tone="dark" />
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.03] p-8 text-center">
                <p className="text-base text-ink-muted">
                  Nu sunt mașini vândute de afișat momentan.
                </p>
              </div>
            )}
          </div>
        </Container>
      </section>
    </Layout>
  )
}

export default MasiniVandute
