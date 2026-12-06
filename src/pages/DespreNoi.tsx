import Layout from "@/components/layout/Layout"
import { Shield, Search, Handshake, CheckCircle, Star } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import Container from "@/components/ui/Container"

const DespreNoi = () => {
  const benefits = [
    "Stoc diversificat de mașini rulate și verificate",
    "Kilometraj real și istoric de service la cerere",
    "RAR efectuat pentru toate autoturismele",
    "Garanție inclusă pentru majoritatea vehiculelor",
    "Consultanță specializată și test drive",
    "Proces de achiziție rapid și transparent",
    "Suport post-vânzare dedicat"
  ]

  const testimonials = [
    {
      name: "Petru Minu",
      review: "Profesionalism, seriozitate și promptitudine. Am achiziționat de curând un autoturism de la ei și sunt extrem de mulțumit. Mașina este impecabilă, exact ca în descriere. Recomand cu încredere!",
      stars: 5,
    },
    {
      name: "Lascu Daniel",
      review: "Servicii de nota 10. Laurențiu este un om deosebit, foarte amabil și dispus să ajute cu orice informație. Totul a decurs rapid și fără bătăi de cap. Voi reveni cu siguranță pe viitor.",
      stars: 5,
    },
    {
      name: "Cristian Cucu",
      review: "Cea mai bună experiență pe care am avut-o la un parc auto. Mașina a fost pregătită exemplar, iar tot procesul a fost transparent. Am primit toate actele și un istoric complet. 5 stele!",
      stars: 5,
    },
  ];

  const values = [
    {
      icon: Search,
      title: "Transparență",
      description:
        "Oferim istoric verificat și informații complete pentru fiecare mașină. Credem că un client informat este un client mulțumit.",
    },
    {
      icon: Shield,
      title: "Calitate Garantată",
      description:
        "Fiecare vehicul este supus unei inspecții riguroase înainte de a fi listat. Standardele noastre sunt ridicate pentru că respectăm investiția dumneavoastră.",
    },
    {
      icon: Handshake,
      title: "Respect pentru Client",
      description:
        "Construim relații pe termen lung bazate pe încredere și consultanță onestă. Succesul nostru se măsoară prin satisfacția clienților noștri.",
    },
  ];

  const [featuredTestimonial, ...supportingTestimonials] = testimonials

  return (
    <Layout>
      {/* 01 — Dark editorial hero */}
      <section
        aria-labelledby="about-hero-title"
        className="relative overflow-hidden border-b border-white/[0.08] bg-ink-deep text-ink-foreground"
      >
        <Container>
          <AnimatedSection className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-16">
            <h1
              id="about-hero-title"
              className="text-balance text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink-foreground sm:text-[2.6rem] lg:col-span-8 lg:text-[2.45rem] xl:text-[3.15rem]"
            >
              Pasiune pentru Mașini de Calitate,{" "}
              <span className="block text-gold-soft">Respect pentru Clienți</span>
            </h1>

            <div className="lg:col-span-4 lg:col-start-9 lg:border-l lg:border-white/10 lg:pl-6 xl:pl-7">
              <p className="text-[15px] leading-[1.75] text-ink-muted sm:text-base">
                La AWD Auto, nu vindem doar mașini, ci construim relații bazate pe încredere și transparență. Descoperă povestea noastră și valorile care ne ghidează în fiecare zi.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* 02 — Founder story and quote */}
      <section
        aria-labelledby="about-story-title"
        className="bg-background py-12 text-foreground sm:py-14 lg:py-20"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <AnimatedSection className="lg:col-span-5">
              <h2
                id="about-story-title"
                className="text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-foreground sm:text-[2.35rem] lg:text-[2.5rem]"
              >
                Povestea Noastră
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
                Motorul și sufletul acestei afaceri de familie este Laurentiu Csibi, omul care demonstrează că pasiunea, onestitatea și responsabilitatea față de clienți sunt valorile care ne propulsează către succes.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <figure className="border-l border-gold/70 pl-5 sm:pl-7 lg:pl-8">
                <blockquote>
                  <p className="text-[1.125rem] italic leading-[1.65] tracking-[-0.01em] text-foreground/85 sm:text-[1.25rem] lg:text-[1.35rem]">
                    "Fiecare mașină are o poveste și fiecare client are un vis. Misiunea mea este să le aduc împreună. La AWD Auto, nu facem compromisuri când vine vorba de calitate și corectitudine. O mașină excelentă și un client fericit sunt cea mai mare satisfacție a mea."
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-foreground sm:text-[15px]">
                  - Laurentiu Csibi, Fondator AWD Auto
                </figcaption>
              </figure>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* 03 — Featured testimonial and supporting reviews */}
      <section
        aria-labelledby="about-testimonials-title"
        className="bg-ink-deep py-12 text-ink-foreground sm:py-14 lg:py-20"
      >
        <Container>
          <AnimatedSection className="mb-9 max-w-2xl lg:mb-12">
            <h2
              id="about-testimonials-title"
              className="text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-ink-foreground sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              Ce Spun Clienții Noștri
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Încrederea și satisfacția clienților sunt cartea noastră de vizită.
            </p>
          </AnimatedSection>

          <div className="grid gap-6 lg:grid-cols-12 lg:gap-0">
            <AnimatedSection className="lg:col-span-7 lg:pr-10">
              <article className="border-l border-gold/70 pl-5 sm:pl-7 lg:pl-8">
                <div className="flex gap-1.5">
                  {[...Array(featuredTestimonial.stars)].map((_, i) => (
                    <Star key={i} className="h-[17px] w-[17px] fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-6 text-[1.2rem] italic leading-[1.55] text-ink-foreground/90 sm:text-[1.3rem] lg:text-[1.5rem]">
                  "{featuredTestimonial.review}"
                </p>
                <footer className="mt-6 text-sm font-bold tracking-[-0.01em] text-ink-foreground/80">
                  — {featuredTestimonial.name}
                </footer>
              </article>
            </AnimatedSection>

            <div className="border-t border-white/10 pt-6 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div className="space-y-6 lg:space-y-0 lg:divide-y lg:divide-white/10">
                {supportingTestimonials.map((testimonial, index) => (
                  <AnimatedSection
                    key={testimonial.name}
                    delay={0.08 + index * 0.06}
                    className={index === 0 ? "lg:pb-7" : "lg:py-7"}
                  >
                    <article>
                      <div className="flex gap-1">
                        {[...Array(testimonial.stars)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                        ))}
                      </div>
                      <p className="mt-3 text-[15px] leading-[1.7] text-ink-muted sm:text-base">
                        "{testimonial.review}"
                      </p>
                      <footer className="mt-3 text-[13px] font-bold text-ink-foreground/75">
                        — {testimonial.name}
                      </footer>
                    </article>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 04 — Values in one refined surface */}
      <section
        aria-labelledby="about-values-title"
        className="bg-background py-12 text-foreground sm:py-14 lg:py-20"
      >
        <Container>
          <AnimatedSection className="mb-8 max-w-2xl lg:mb-10">
            <h2
              id="about-values-title"
              className="text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-foreground sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              Valorile care Ne Ghidează
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.06}>
            <div className="grid divide-y divide-[#E9E5DB] overflow-hidden rounded-[1.25rem] border border-[#E4E1D8] bg-white shadow-[0_30px_80px_-60px_rgba(16,18,21,0.45)] md:grid-cols-3 md:divide-x md:divide-y-0">
              {values.map(({ icon: Icon, title, description }) => (
                <article key={title} className="p-6 sm:p-7 lg:p-10">
                  <Icon className="h-6 w-6 text-gold-contrast" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mt-5 text-[1.05rem] font-bold leading-snug tracking-[-0.015em] text-foreground">
                    {title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted-foreground">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* 05 — Light benefits list into the dark footer */}
      <section
        aria-labelledby="about-benefits-title"
        className="border-t border-[#DCD8CC] bg-secondary py-12 text-foreground sm:py-14 lg:py-20"
      >
        <Container>
          <AnimatedSection className="mb-8 max-w-2xl lg:mb-10">
            <h2
              id="about-benefits-title"
              className="text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-foreground sm:text-[2.35rem] lg:text-[2.5rem]"
            >
              Beneficiile AWD Auto
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.06}>
            <ul className="grid md:grid-cols-2 md:gap-x-12">
              {benefits.map((benefit, index) => (
                <li
                  key={benefit}
                  className={[
                    "flex items-start gap-3 border-b border-[#D5D1C4] py-4 md:py-5",
                    index === 4 || index === 5 ? "md:border-b-0" : "",
                    index === 6 ? "border-b-0 md:col-span-2 md:border-t md:border-b-0" : "",
                  ].filter(Boolean).join(" ")}
                >
                  <CheckCircle
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-contrast"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span className="text-[15px] leading-[1.65] text-foreground/80 sm:text-base">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </Container>
      </section>
    </Layout>
  )
}

export default DespreNoi
