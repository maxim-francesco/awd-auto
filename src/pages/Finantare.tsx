import Layout from "@/components/layout/Layout"
import { CheckCircle, UserCheck, Building, FileText } from "lucide-react"
import Container from "@/components/ui/Container"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { API_BASE_URL, BUSINESS_ID } from "@/config/apiConfig"

// Import logos
import tbiLogo from '@/assets/logos/tbi-featured_logo.png';
import unicreditLogo from '@/assets/logos/ucfin-logo-white.svg';
import porscheLogo from '@/assets/logos/porsche2.png';
import b2Image from '@/assets/logos/b2.png';

const Finantare = () => {
  const [isGdprChecked, setIsGdprChecked] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGdprChecked) return;

    setIsSubmitting(true);
    try {
      const message = "Solicitare finanțare";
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
          type: "FINANCING",
        }),
      });

      if (response.ok) {
        toast.success("Mesajul a fost trimis. Te contactăm în curând.");
        setName("");
        setEmail("");
        setPhone("");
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

  return (
    <Layout>
      {/* 1. Compact dark editorial intro */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-ink-deep text-ink-foreground">
        <Container>
          <AnimatedSection className="max-w-3xl py-10 sm:py-12 lg:py-14">
            <h1 className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground sm:text-4xl lg:text-[2.65rem]">
              Finanțare
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Colaborăm cu parteneri financiari de renume pentru a oferi soluții de leasing și credit auto personalizate, adaptate nevoilor dumneavoastră.
            </p>
          </AnimatedSection>
        </Container>
      </section>

      {/* 2. Pay in installments — warm light */}
      <section className="bg-background py-12 text-foreground lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-14">
            {/* Left Column */}
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground lg:text-4xl">
                Plătește în rate fără avans
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Aplică folosind formularul alăturat pentru a vedea dacă ești eligibil pentru finanțare.
              </p>
            </div>

            {/* Right Column - Form */}
            <div>
              <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-30px_rgba(16,18,21,0.2)] sm:p-7">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name-contact" className="text-[13px] font-semibold text-foreground">Nume*</Label>
                    <Input
                      id="name-contact"
                      placeholder="Numele tău"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="min-h-[46px] bg-white border-[#DFDDD6] text-[15px] text-foreground focus-visible:ring-gold md:text-[15px]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-contact" className="text-[13px] font-semibold text-foreground">Email*</Label>
                    <Input
                      id="email-contact"
                      type="email"
                      placeholder="adresa@email.ro"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-h-[46px] bg-white border-[#DFDDD6] text-[15px] text-foreground focus-visible:ring-gold md:text-[15px]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone-contact" className="text-[13px] font-semibold text-foreground">Număr de telefon*</Label>
                    <Input
                      id="phone-contact"
                      type="tel"
                      placeholder="+40 722 123 456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="min-h-[46px] bg-white border-[#DFDDD6] text-[15px] text-foreground focus-visible:ring-gold md:text-[15px]"
                      required
                    />
                  </div>
                  <div className="flex items-start space-x-3 pt-2">
                    <Checkbox
                      id="gdpr-finantare"
                      checked={isGdprChecked}
                      onCheckedChange={(checked) => setIsGdprChecked(checked as boolean)}
                      className="mt-0.5 border-[#CFCBC0] data-[state=checked]:bg-gold data-[state=checked]:text-ink"
                    />
                    <Label htmlFor="gdpr-finantare" className="text-[13px] font-normal leading-relaxed text-muted-foreground">
                      Sunt de acord ca datele mele să fie procesate în vederea realizării ofertei solicitate.
                    </Label>
                  </div>
                  <button
                    type="submit"
                    disabled={!isGdprChecked || isSubmitting}
                    className="btn-gold w-full min-h-[48px] text-base font-bold text-ink"
                  >
                    {isSubmitting ? "Se trimite..." : "Aplică Acum"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Partner criteria — warm light */}
      <section className="border-y border-border/70 bg-background py-12 text-foreground lg:py-16">
        <Container>
          <div className="mb-9 text-center">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground lg:text-4xl">
              Detalii Finanțare Parteneri
            </h2>
          </div>

          <Tabs defaultValue="unicredit" className="w-full max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 h-auto rounded-xl border border-[#E4E1D8] bg-white p-1.5">
              <TabsTrigger
                value="tbi"
                className="min-w-0 whitespace-normal rounded-lg px-2 py-3 text-center text-[14px] font-semibold leading-tight text-muted-foreground data-[state=active]:bg-gold data-[state=active]:text-ink data-[state=active]:font-bold transition-all sm:text-[14.5px]"
              >
                Detalii TBI Bank
              </TabsTrigger>
              <TabsTrigger
                value="unicredit"
                className="min-w-0 whitespace-normal rounded-lg px-2 py-3 text-center text-[14px] font-semibold leading-tight text-muted-foreground data-[state=active]:bg-gold data-[state=active]:text-ink data-[state=active]:font-bold transition-all sm:text-[14.5px]"
              >
                Detalii UniCredit Consumer Financing
              </TabsTrigger>
            </TabsList>

            {/* --- TBI Bank Content --- */}
            <TabsContent value="tbi" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                {/* Left Column - Persoane Fizice */}
                <div className="space-y-6 rounded-2xl border border-[#E4E1D8] bg-white p-6 sm:p-7">
                  <h3 className="mb-4 border-b border-[#ECEAE3] pb-3 text-xl font-bold text-foreground">
                    Finanțare Persoane Fizice
                  </h3>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gold-contrast">Criterii de eligibilitate:</h4>
                    <ul className="list-none space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Vârsta: 18-75 ani (la terminarea creditului)</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Minim 3 luni la actualul angajator (3 salarii încasate și declarate la ANAF)</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Salariu minim: 2000 lei</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Pensie minimă: 1250 lei</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Acceptăm venit din: salarii, pensii, PFA, șoferi cu diurne, chirii, dividente, indemnizații</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Dacă clientul nu se încadrează singur, TBI Bank acceptă un codebitor (nu este obligatoriu să fie din familie)</span></li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-gold-contrast">Detalii Credit:</h4>
                    <ul className="list-none space-y-2 text-[15px] leading-relaxed text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Sumă finanțată: 3.000 - 150.000 RON</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Timp de răspuns: 15 min - 120 min</span></li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-gold-contrast">Criterii pentru Venituri din Străinătate:</h4>
                    <ul className="list-none space-y-2 text-[15px] leading-relaxed text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Contract de muncă pe perioadă nedeterminată, cu o vechime de minim 6 luni.</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Dacă aveți Istoric Creditare în România în ultimii 5 ani, nu aveți nevoie de girant. Dacă nu, este nevoie de un girant angajat de minim 3 luni (se acceptă și pensionari).</span></li>
                    </ul>
                  </div>
                </div>

                {/* Right Column - Persoane Juridice */}
                <div className="space-y-6 rounded-2xl border border-[#E4E1D8] bg-white p-6 sm:p-7">
                  <h3 className="mb-4 border-b border-[#ECEAE3] pb-3 text-xl font-bold text-foreground">
                    Finanțare Persoane Juridice
                  </h3>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gold-contrast">Criterii de Eligibilitate:</h4>
                    <ul className="list-none space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Cifră de afaceri minimă: 500.000 RON</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Cifră de afaceri minimă (transport și construcții): 1.500.000 RON</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Vechime firmă: minim 1 an</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Bilanțul pe anul anterior trebuie să fie depus.</span></li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gold-contrast">Detalii Finanțare:</h4>
                    <ul className="list-none space-y-2 text-[15px] leading-relaxed text-muted-foreground">
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Sumă maximă finanțată: 250.000 RON</span></li>
                      <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Se finanțează până la 10% din cifra de afaceri.</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* --- UniCredit Consumer Financing Content --- */}
            <TabsContent value="unicredit" className="mt-6 rounded-2xl border border-[#E4E1D8] bg-white p-6 sm:p-7">
              <div className="mb-7 flex justify-center">
                <div className="rounded-xl bg-ink-deep px-6 py-4">
                  <img 
                    src={unicreditLogo} 
                    alt="UniCredit Consumer Financing" 
                    className="h-14 md:h-16 w-auto mx-auto object-contain" 
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* --- Left Column: Product Features --- */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold mb-3 text-gold-contrast">Caracteristici Produs</h3>
                  
                  <ul className="list-none space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                    <li><strong className="text-foreground">Tip bun:</strong> Autoturism rulat</li>
                    <li><strong className="text-foreground">Perioadă maximă:</strong> Până la 5 ani</li>
                    <li><strong className="text-foreground">Dobândă:</strong> Fixă pe toată perioada creditului</li>
                    <li><strong className="text-foreground">Valoare finanțată:</strong> 16.000 - 300.000 Lei</li>
                    <li><strong className="text-foreground">Codebitor:</strong> Acceptat</li>
                    <li><strong className="text-foreground">Asigurare de viață:</strong> Opțională</li>
                    <li>
                      <strong className="text-foreground">Avans minim:</strong>
                      <ul className="list-['-_'] list-outside pl-5 mt-1 space-y-1 text-[13px] leading-relaxed">
                        <li><strong>0%</strong> pentru credite de până la 150.000 RON</li>
                        <li><strong>10%</strong> pentru credite între 150.001 și 200.000 RON</li>
                        <li><strong>20%</strong> pentru credite de peste 200.000 RON</li>
                      </ul>
                    </li>
                  </ul>
                </div>

                {/* --- Right Column: Eligibility & Documents --- */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold mb-3 text-gold-contrast">Condiții de Acordare (Persoane Fizice)</h3>
                  
                  <p className="text-[15px] leading-relaxed text-muted-foreground">Vârsta între <strong className="text-foreground">22 și 70 de ani</strong> (la finalizarea contractului).</p>

                  <h4 className="font-semibold text-gold-contrast pt-2">Documente Necesare:</h4>
                  <ul className="list-none space-y-2 text-[15px] leading-relaxed text-muted-foreground">
                    <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Actul de identitate</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Acord de consultare ANAF (se completează la locație)</span></li>
                    <li className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-gold-contrast mt-0.5 flex-shrink-0" /><span>Documente doveditoare pentru alte venituri (chirii, dividente, etc.)</span></li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Container>
      </section>
      
      {/* 4. Business Documentation Section - Warm Light Surface */}
      <section className="bg-background py-12 text-foreground lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-14">
            {/* Left Column (Text) */}
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground lg:text-4xl">
                Afaceri: Documentația Necesară Pentru Finanțare
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                Oferim soluții de finanțare și pentru persoane juridice, cu un pachet de documente adaptat nevoilor de business.
              </p>
              <ul className="space-y-4 pt-2">
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full border border-gold/30 bg-gold/10 flex items-center justify-center text-gold-contrast">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Identificare Reprezentant Legal</h4>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">Copie a actului de identitate pentru administratorul sau reprezentantul legal al firmei.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full border border-gold/30 bg-gold/10 flex items-center justify-center text-gold-contrast">
                    <Building className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Certificat de Înregistrare</h4>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">Copie a Certificatului de Înregistrare a companiei (CUI).</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full border border-gold/30 bg-gold/10 flex items-center justify-center text-gold-contrast">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Bilanțuri Contabile</h4>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">Ultimele bilanțuri contabile anuale.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full border border-gold/30 bg-gold/10 flex items-center justify-center text-gold-contrast">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Balanță Contabilă Lunară</h4>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">Cea mai recentă balanță contabilă lunară.</p>
                  </div>
                </li>
              </ul>
            </div>
            {/* Right Column (Image) */}
            <div className="order-first md:order-last overflow-hidden rounded-2xl border border-border shadow-card">
              <img 
                src={b2Image}
                alt="Documentație finanțare persoane juridice"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Financial Partners Section - Deep Dark Surface */}
      <section className="border-t border-white/[0.08] bg-ink-deep py-12 text-ink-foreground lg:py-16">
        <Container>
          <div className="mb-9 text-center">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink-foreground lg:text-4xl">
              Partenerii Noștri de Încredere
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] text-ink-muted sm:text-base">
              Colaborăm cu lideri de piață pentru a vă oferi cele mai avantajoase și flexibile soluții de finanțare.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Credit Auto */}
            <div className="rounded-2xl border border-ink-border bg-ink-raised p-6 text-center space-y-5">
              <h3 className="text-xl font-bold text-gold">Credit Auto</h3>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-24 w-full items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] px-3">
                    <img
                      src={unicreditLogo}
                      alt="Logo UniCredit Consumer Financing"
                      className="h-[52px] w-auto max-w-full object-contain"
                    />
                  </div>
                  <p className="text-center text-[13px] font-semibold leading-snug text-ink-foreground/80">UniCredit Consumer Financing</p>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-24 w-full items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] px-3">
                    <img
                      src={tbiLogo}
                      alt="TBI Bank Logo"
                      className="h-[76px] w-auto max-w-full object-contain"
                    />
                  </div>
                  <p className="text-center text-[13px] font-semibold leading-snug text-ink-foreground/80">TBI Bank</p>
                </div>
              </div>
            </div>

            {/* Leasing Auto */}
            <div className="rounded-2xl border border-ink-border bg-ink-raised p-6 text-center space-y-5">
              <h3 className="text-xl font-bold text-gold">Leasing Auto</h3>
              <div className="pt-1">
                <div className="mx-auto flex w-full max-w-[15rem] flex-col items-center gap-3">
                  <div className="flex h-24 w-full items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.04] px-3">
                    <img
                      src={porscheLogo}
                      alt="Porsche Leasing Logo"
                      className="max-h-[52px] w-auto max-w-full rounded-[3px] object-contain"
                    />
                  </div>
                  <p className="text-center text-[13px] font-semibold leading-snug text-ink-foreground/80">Porsche Leasing</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

export default Finantare;
