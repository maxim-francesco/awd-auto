import Layout from "@/components/layout/Layout"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import Container from "@/components/ui/Container"
import { toast } from "sonner"
import { API_BASE_URL, BUSINESS_ID } from "@/config/apiConfig"

const Contact = () => {
  const [isGdprChecked, setIsGdprChecked] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGdprChecked) return;

    setIsSubmitting(true);
    try {
      const trimmedName = `${firstName} ${lastName}`.trim();
      const combinedMessage = `Subiect: ${subject}\n\n${message}`;

      const response = await fetch(`${API_BASE_URL}/api/public/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessId: BUSINESS_ID,
          name: trimmedName,
          email,
          phone,
          message: combinedMessage,
          type: "GENERAL",
        }),
      });

      if (response.ok) {
        toast.success("Mesajul a fost trimis. Te contactăm în curând.");
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setSubject("");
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

  return (
    <Layout>
      {/* Compact dark editorial intro */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-ink-deep text-ink-foreground">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(ellipse_at_right,rgba(217,172,70,0.12),transparent_65%)] lg:block" />
        <Container className="relative">
          <div className="max-w-3xl py-10 sm:py-12 lg:py-14">
            <h1 className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink-foreground sm:text-4xl lg:text-[2.65rem]">
              Contactează AWD Auto - Parc Auto în Cluj-Napoca
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Suntem aici să vă ajutăm să găsiți mașina perfectă pentru dumneavoastră. Contactați-ne pentru mai multe informații.
            </p>
          </div>
        </Container>
      </section>

      {/* Warm light contact surface */}
      <section className="bg-background py-12 text-foreground lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Contact information & map */}
            <div className="min-w-0 space-y-5">
              <div>
                <h2 className="text-xl font-extrabold tracking-[-0.02em] text-foreground sm:text-2xl">
                  Informații de Contact
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl border border-[#E4E1D8] bg-white p-4">
                    <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-gold/10 text-gold-contrast">
                      <MapPin className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Adresa</h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-foreground">
                        Strada Plevnei 117<br />
                        Cluj-Napoca, 400394, România
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-[#E4E1D8] bg-white p-4">
                    <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-gold/10 text-gold-contrast">
                      <Phone className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Telefon</h3>
                      <a href="tel:0752228593" className="mt-1.5 block text-[14.5px] font-semibold text-foreground transition-colors hover:text-gold-contrast">
                        0752 228 593
                      </a>
                      <a href="tel:0752575616" className="mt-0.5 block text-[14.5px] font-semibold text-foreground transition-colors hover:text-gold-contrast">
                        0752 575 616
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-[#E4E1D8] bg-white p-4">
                    <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-gold/10 text-gold-contrast">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Email</h3>
                      <a href="mailto:contact@awdauto.ro" className="mt-1.5 block break-all text-[14.5px] font-semibold text-foreground transition-colors hover:text-gold-contrast">
                        contact@awdauto.ro
                      </a>
                      <a href="mailto:vanzari@awdauto.ro" className="mt-0.5 block break-all text-[14.5px] font-semibold text-foreground transition-colors hover:text-gold-contrast">
                        vanzari@awdauto.ro
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-[#E4E1D8] bg-white p-4">
                    <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-gold/10 text-gold-contrast">
                      <Clock className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted-foreground">Program</h3>
                      <div className="mt-1.5 space-y-0.5 text-[14.5px] leading-relaxed text-foreground">
                        <p>Luni - Vineri: 09:00 - 18:00</p>
                        <p>Sâmbătă: 09:00 - 14:00</p>
                        <p>Duminică: Închis</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map — source unchanged */}
              <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2732.991192070335!2d23.62140881585293!3d46.7820649791395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47490c10257e8e5b%3A0x8686d45e76472251!2sStrada%20Plevnei%20117%2C%20Cluj-Napoca%20400394!5e0!3m2!1sen!2sro!4v1668583488772!5m2!1sen!2sro"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="AWD Auto Locație"
                />
              </div>
            </div>

            {/* Contact form — white refined surface */}
            <div className="min-w-0 rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-[0_1px_2px_rgba(16,18,21,0.04),0_18px_40px_-30px_rgba(16,18,21,0.2)] sm:p-7 lg:p-8">
              <div className="mb-5">
                <h2 className="text-xl font-extrabold tracking-[-0.02em] text-foreground sm:text-2xl">
                  Trimite-ne un Mesaj
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName" className="text-[13px] font-semibold text-foreground">Prenume</Label>
                    <Input
                      id="firstName"
                      placeholder="Prenumele tău"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="lastName" className="text-[13px] font-semibold text-foreground">Nume</Label>
                    <Input
                      id="lastName"
                      placeholder="Numele tău"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-[13px] font-semibold text-foreground">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="adresa@email.ro"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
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
                      className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="subject" className="text-[13px] font-semibold text-foreground">Subiect</Label>
                  <Input
                    id="subject"
                    placeholder="Subiectul mesajului"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="min-h-[46px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-[13px] font-semibold text-foreground">Mesajul tău</Label>
                  <Textarea
                    id="message"
                    placeholder="Spune-ne cum te putem ajuta..."
                    className="min-h-[120px] border-[#DFDDD6] bg-white text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-gold md:text-[15px]"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-start space-x-3 pt-1">
                  <Checkbox
                    id="gdpr-contact"
                    checked={isGdprChecked}
                    onCheckedChange={(checked) => setIsGdprChecked(checked as boolean)}
                    className="mt-0.5 border-[#CFCBC0] data-[state=checked]:bg-gold data-[state=checked]:text-ink"
                  />
                  <Label htmlFor="gdpr-contact" className="cursor-pointer text-[13px] font-normal leading-relaxed text-muted-foreground">
                    Am citit și sunt de acord cu <a href="/politica-confidentialitate" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-contrast underline hover:text-foreground">Politica de Confidențialitate</a> a site-ului.
                  </Label>
                </div>

                <button
                  type="submit"
                  disabled={!isGdprChecked || isSubmitting}
                  className="btn-gold mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 text-base font-bold text-ink disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Se trimite..." : "Trimite Mesajul"}
                </button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
  )
}

export default Contact
