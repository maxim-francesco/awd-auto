import Layout from "@/components/layout/Layout"
import { AlertCircle, Search, ListChecks, Percent, Shield, HardDrive, Cpu, Check, Calendar, Target, ShieldCheck } from "lucide-react"
import { AnimatedSection, StaggeredGrid, StaggeredItem } from "@/components/ui/animated-section"
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Container from "@/components/ui/Container";

const BenefitsWarrantyPage = () => {
  const benefits = [
    {
      icon: Search,
      title: "Istoric Verificat",
      description: "Fiecare mașină din parcul nostru vine cu un istoric de service transparent. Cumpără cu încredere, știind exact trecutul mașinii tale."
    },
    {
      icon: ListChecks,
      title: "Inspecție Tehnică Riguroasă",
      description: "Înainte de a fi listată, fiecare mașină este supusă unei inspecții amănunțite în peste 100 de puncte de către mecanicii noștri parteneri."
    },
    {
      icon: ShieldCheck,
      title: "RAR Efectuat",
      description: "Pentru siguranța ta și un plus de confort, toate mașinile noastre vin cu RAR-ul deja efectuat. Ne asigurăm că fiecare detaliu tehnic este în regulă, oferindu-ți servicii de cea mai înaltă calitate."
    },
    {
      icon: Percent,
      title: "Finanțare Personalizată",
      description: "Oferim soluții de finanțare rapide și flexibile prin partenerii noștri de încredere, adaptate perfect bugetului și nevoilor tale."
    },
    {
      icon: Shield,
      title: "Garanție Inclusă",
      description: "Condu fără griji din prima zi. Fiecare mașină vândută de noi beneficiază de pachetul de garanție de bază PLUS, oferit prin partenerul nostru Defend Insurance."
    }
  ]

  const warrantyPlans = [
    {
      title: "DELUXE",
      isUpgrade: true,
      icon: ShieldCheck,
      eligibility: { age: 6, mileage: 160000 },
      coverage: "Asigurare împotriva daunelor mecanice, electrice și electronice.",
      coveredComponents: [
        "Transmisie", "Motor", "Diferențial", "Consumabile", "Tractare auto",
        "Tracțiune pe 4 roți", "Ambreiaj", "Frâne",
        "Sistem de alimentare", "Instalație electrică",
        "Direcție (inclusiv servodirecție)", "Sistem de răcire al motorului",
        "Sistem de injecție de combustibil", "Aer condiționat"
      ],
      period: "12, 24, sau 36 de luni",
      claimLimit: "Până la prețul de achiziție"
    },
    {
      title: "ADVANTAGE",
      isUpgrade: true,
      icon: HardDrive,
      eligibility: { age: 6, mileage: 200000 },
      coverage: "Asigurare împotriva daunelor mecanice, electrice și electronice.",
      coveredComponents: [
        "Transmisie", "Motor", "Diferențial", "Consumabile", "Tractare auto",
        "Tracțiune pe 4 roți", "Ambreiaj", "Frâne",
        "Sistem de alimentare", "Instalație electrică",
        "Direcție (inclusiv servodirecție)", "Sistem de răcire al motorului",
        "Sistem de injecție de combustibil", "Aer condiționat"
      ],
      period: "12, 24, sau 36 de luni"
    },
    {
      title: "COMFORT",
      isUpgrade: true,
      icon: Cpu,
      eligibility: { age: 10, mileage: 250000 },
      coverage: "Asigurare împotriva daunelor mecanice sau electrice.",
      coveredComponents: [
        "Transmisie", "Motor", "Diferențial", "Consumabile", "Tractare auto",
        "Tracțiune pe 4 roți", "Ambreiaj", "Frâne",
        "Sistem de alimentare", "Instalație electrică",
        "Direcție (inclusiv servodirecție)", "Sistem de răcire al motorului"
      ],
      period: "12, 24, sau 36 de luni"
    },
    {
      title: "PLUS",
      isIncluded: true,
      icon: Shield,
      eligibility: { age: 15, mileage: 300000 },
      coverage: "Asigurare împotriva daunelor mecanice.",
      coveredComponents: [
        "Transmisie", "Motor", "Diferențial", "Consumabile", "Tractare auto"
      ],
      period: "12, 24, sau 36 de luni"
    }
  ]

  const faqItems = [
    {
      question: "Ce înseamnă \"istoric verificat\"?",
      answer: "Înseamnă că am verificat istoricul de service și daunalitate al mașinii prin reprezentanțe și baze de date specializate. Vă oferim un raport detaliat pentru a garanta transparența totală a achiziției dumneavoastră."
    },
    {
      question: "Pachetul de garanție PLUS este inclus în prețul mașinii?",
      answer: "Da, pachetul de garanție de bază PLUS este inclus pentru majoritatea vehiculelor eligibile din parcul nostru. Există posibilitatea de a face upgrade la un pachet superior (Comfort, Advantage, Deluxe) contra unui cost suplimentar, în funcție de preferințele dumneavoastră și de eligibilitatea vehiculului."
    },
    {
      question: "Unde pot efectua reparațiile în caz de daună acoperită de garanție?",
      answer: "Reparațiile se pot efectua în orice service autorizat RAR din România. Partenerul nostru, Defend Insurance, vă va ghida pe parcursul întregului proces de notificare și soluționare a daunei."
    },
    {
      question: "Pot achiziționa o mașină dacă nu sunt din Cluj-Napoca?",
      answer: "Desigur. Oferim consultanță online și video pentru a vă prezenta mașina în detaliu. De asemenea, vă putem asista cu obținerea numerelor provizorii pentru a putea pleca în siguranță spre localitatea dumneavoastră."
    }
  ];

  return (
    <Layout>
      {/* 1. Compact dark editorial intro */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-ink-deep text-ink-foreground">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(ellipse_at_right,rgba(217,172,70,0.12),transparent_65%)] lg:block" />
        <Container className="relative">
          <AnimatedSection className="max-w-3xl py-10 sm:py-12 lg:py-14">
            <h1 className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground sm:text-4xl lg:text-[2.65rem]">
              Liniștea Ta Este Prioritatea Noastră
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Află detalii despre pachetul de garanție PLUS inclus la fiecare achiziție și despre opțiunile de upgrade disponibile pentru liniștea ta completă.
            </p>
          </AnimatedSection>
        </Container>
      </section>

      {/* 2. Warranty plans — warm light */}
      <section className="bg-background py-12 text-foreground lg:py-16">
        <Container>
          <AnimatedSection className="mb-8 max-w-2xl lg:mb-10">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Pachete de Garanție Extinsă
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Oferite prin partenerul nostru de încredere <strong className="font-semibold text-foreground">Defend Insurance</strong>, pentru o experiență fără griji.
            </p>
          </AnimatedSection>

          <StaggeredGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5">
            {warrantyPlans.map((plan, index) => (
              <StaggeredItem key={index}>
                <div className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                  plan.isIncluded
                    ? "border-gold/50 shadow-[0_1px_2px_rgba(16,18,21,0.04),0_20px_45px_-32px_rgba(217,172,70,0.55)]"
                    : "border-[#E4E1D8] shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-34px_rgba(16,18,21,0.28)] hover:border-gold/40"
                }`}>
                  <div className={`h-1 w-full ${plan.isIncluded ? "bg-gold" : "bg-gold/30"}`} />
                  {plan.isIncluded && (
                    <div className="absolute right-4 top-4 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                      INCLUS ÎN PREȚ
                    </div>
                  )}
                  <div className="border-b border-[#ECEAE3] p-5">
                    <div className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold-contrast">
                      <plan.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold tracking-[-0.01em] text-foreground">
                      Programul {plan.title}
                    </h3>
                    {plan.isUpgrade && (
                      <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                        Opțiune de Upgrade
                      </p>
                    )}
                  </div>

                  <div className="flex flex-grow flex-col gap-4 p-5">
                    <div className="rounded-xl border border-[#ECEAE3] bg-[#FAF9F6] p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Eligibilitate</p>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-contrast" />
                          <span className="text-[13px] font-semibold text-foreground">Maxim {plan.eligibility.age} ani</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Target className="h-3.5 w-3.5 shrink-0 text-gold-contrast" />
                          <span className="text-[13px] font-semibold text-foreground">Maxim {plan.eligibility.mileage.toLocaleString()} km</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Acoperire</p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-foreground">{plan.coverage}</p>
                    </div>

                    {plan.claimLimit && (
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Limită de îndeplinire</p>
                        <p className="mt-1.5 text-[14px] font-semibold text-foreground">{plan.claimLimit}</p>
                      </div>
                    )}

                    <Separator className="bg-[#ECEAE3]" />

                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Exemple de componente acoperite</h4>
                      <ul className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1.5">
                        {plan.coveredComponents.map((comp, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-[13px] leading-snug text-foreground/90">
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-gold-contrast" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto border-t border-[#ECEAE3] pt-3.5">
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Parametri Opționali</h4>
                      <p className="mt-1.5 text-[13px]">
                        <span className="text-muted-foreground">Perioadă:</span>{" "}
                        <span className="font-semibold text-foreground">{plan.period}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </StaggeredItem>
            ))}
          </StaggeredGrid>

          <AnimatedSection className="mx-auto mt-8 max-w-4xl">
            <div className="flex items-start gap-3.5 rounded-2xl border border-gold/30 bg-gold/[0.07] p-5 sm:items-center">
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-contrast sm:mt-0" />
              <div>
                <h4 className="text-sm font-bold text-foreground sm:text-base">Notă importantă pentru vehicule hibrid</h4>
                <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">Pentru mașinile de tip PHEV (Plug-in Hybrid) și HEV (Hybrid), pachetele de garanție acoperă și componentele specifice sistemului de propulsie hibrid.</p>
              </div>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* 3. Benefits — predominantly light */}
      <section className="border-y border-border/70 bg-[#EFECE4]/70 py-12 text-foreground lg:py-16">
        <Container>
          <AnimatedSection className="mb-8 max-w-2xl lg:mb-10">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Beneficiile Tale Când Alegi AWD Auto
            </h2>
          </AnimatedSection>

          <StaggeredGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:gap-5">
            {benefits.map((benefit, index) => (
              <StaggeredItem key={index}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E4E1D8] bg-white p-5 transition-colors duration-300 hover:border-gold/40">
                  <div className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold-contrast">
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-foreground">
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

      {/* 4. FAQ — warm light */}
      <section className="bg-background py-12 text-foreground lg:py-16">
        <Container className="max-w-4xl">
          <AnimatedSection className="mb-7">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Întrebări Frecvente
            </h2>
          </AnimatedSection>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white">
                <AccordionTrigger className="px-5 py-4 text-left text-[15px] font-bold text-foreground hover:no-underline sm:px-6 sm:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground sm:px-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>
    </Layout>
  )
}

export default BenefitsWarrantyPage;
