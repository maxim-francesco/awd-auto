import Layout from "@/components/layout/Layout"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Search, ListChecks, Truck, MessageSquare } from "lucide-react"
import { AnimatedSection, StaggeredGrid, StaggeredItem } from "@/components/ui/animated-section"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import Container from "@/components/ui/Container"
import { toast } from "sonner"
import { API_BASE_URL, BUSINESS_ID } from "@/config/apiConfig"

const MasiniLaComanda = () => {
  const [isGdprChecked, setIsGdprChecked] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGdprChecked) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/public/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessId: BUSINESS_ID,
          name,
          email,
          phone,
          message,
          type: "ORDER",
        }),
      });

      if (response.ok) {
        toast.success("Mesajul a fost trimis. Te contactăm în curând.");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setIsGdprChecked(false);
      } else {
        toast.error("A apărut o eroare. Încearcă din nou sau sună-ne.");
      }
    } catch (err) {
      console.error(err);
      toast.error("A apărut o eroare. Încearcă din nou sau sună-ne.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    {
      icon: MessageSquare,
      title: "Pasul 1: Consultanță",
      description: "Ne spui ce mașină visezi, ce buget ai și care sunt dotările esențiale. Stabilim împreună toate detaliile pentru a găsi exact ce îți dorești."
    },
    {
      icon: Search,
      title: "Pasul 2: Căutare și Selecție",
      description: "Căutăm în rețeaua noastră de parteneri europeni de încredere și îți prezentăm cele mai bune opțiuni, cu transparență totală asupra costurilor."
    },
    {
      icon: ListChecks,
      title: "Pasul 3: Verificare Completă",
      description: "Verificăm tehnic și estetic fiecare mașină selectată pentru a ne asigura că respectă standardele noastre de calitate. Primești raportul complet."
    },
    {
      icon: Truck,
      title: "Pasul 4: Livrare în Siguranță",
      description: "Ne ocupăm de toată logistica, inclusiv transport, formalități vamale și înmatriculare, și îți livrăm mașina direct în Cluj-Napoca."
    }
  ]

  return (
    <Layout>
      {/* Compact dark editorial intro */}
      <section className="border-b border-white/[0.08] bg-ink-deep text-ink-foreground">
        <Container>
          <AnimatedSection className="max-w-3xl py-10 sm:py-12 lg:py-14">
            <h1 className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground sm:text-4xl lg:text-[2.65rem]">
              Nu găsești mașina dorită?{" "}
              <span className="block text-gold-soft">O aducem noi pentru tine!</span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Spune-ne ce cauți și echipa noastră se va ocupa de tot procesul, de la căutare și verificare, până la livrare direct la ușa ta.
            </p>
          </AnimatedSection>
        </Container>
      </section>

      {/* Process — warm light */}
      <section className="bg-background py-12 text-foreground lg:py-16">
        <Container>
          <AnimatedSection className="mb-8 max-w-2xl lg:mb-10">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Cum Funcționează?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Procesul nostru este simplu, transparent și conceput pentru a-ți oferi liniște și siguranță.
            </p>
          </AnimatedSection>

          <StaggeredGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <StaggeredItem key={index}>
                <div className="flex h-full flex-col rounded-2xl border border-[#E4E1D8] bg-white p-5 transition-colors duration-300 hover:border-gold/40 sm:p-6">
                  <div className="grid h-11 w-11 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold-contrast">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold leading-snug text-foreground sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </StaggeredItem>
            ))}
          </StaggeredGrid>
        </Container>
      </section>

      {/* White refined form surface */}
      <section className="border-t border-border/70 bg-background py-12 text-foreground lg:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-30px_rgba(16,18,21,0.2)] sm:p-8 lg:p-10">
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.7rem]">
                  Trimite o Cerere de Ofertă
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-[13px] font-semibold text-foreground">Nume și Prenume</Label>
                    <Input
                      id="name"
                      placeholder="Numele tău"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="min-h-[44px] border-[#DFDDD6] bg-white text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-[13px] font-semibold text-foreground">Telefon</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+40 722 123 456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="min-h-[44px] border-[#DFDDD6] bg-white text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[13px] font-semibold text-foreground">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="adresa@email.ro"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[44px] border-[#DFDDD6] bg-white text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-[13px] font-semibold text-foreground">Descrie mașina dorită</Label>
                  <Textarea
                    id="message"
                    placeholder="Ex: Audi A6, după 2019, sub 100.000 km, buget ~25.000€, scaune încălzite, trapă..."
                    className="min-h-[130px] border-[#DFDDD6] bg-white text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-start space-x-3 pt-1">
                  <Checkbox
                    id="gdpr-comanda"
                    checked={isGdprChecked}
                    onCheckedChange={(checked) => setIsGdprChecked(checked as boolean)}
                    className="mt-0.5 border-[#CFCBC0] data-[state=checked]:bg-gold data-[state=checked]:text-ink"
                  />
                  <Label htmlFor="gdpr-comanda" className="text-[13px] font-normal leading-relaxed text-muted-foreground">
                    Am citit și sunt de acord cu <a href="/politica-confidentialitate" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-contrast underline hover:text-foreground">Politica de Confidențialitate</a> a site-ului.
                  </Label>
                </div>

                <button
                  type="submit"
                  disabled={!isGdprChecked || isSubmitting}
                  className="btn-gold min-h-[48px] w-full text-base font-bold text-ink"
                >
                  {isSubmitting ? "Se trimite..." : "Trimite Cererea"}
                </button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

export default MasiniLaComanda;
