"use client"

import { Link } from "react-router-dom"
import { Phone, Mail, MapPin } from "lucide-react"
import { FaFacebookF, FaTiktok, type IconType } from "react-icons/fa6"
import awdLogo from "@/assets/awd_final.png"
import { SOCIAL_PROFILES, type SocialProfile } from "@/config/socialLinks"

const SOCIAL_ICONS: Record<SocialProfile["id"], IconType> = {
  facebook: FaFacebookF,
  tiktok: FaTiktok,
}

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.08] bg-ink-deep text-ink-muted">
      <div className="mx-auto max-w-7xl px-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_0.8fr] lg:gap-12">
          {/* About */}
          <div className="space-y-4">
            <Link to="/" className="inline-block rounded-md" aria-label="AWD Auto, pagina principală">
              <img
                src={awdLogo}
                alt="AWD Auto Logo"
                className="h-12 w-auto object-contain md:h-14"
              />
            </Link>
            <p className="max-w-xs text-[14.5px] leading-relaxed text-ink-muted">
              AWD Auto - Partenerul tău de încredere pentru achiziționarea mașinii perfecte. Calitate, transparență și servicii premium în Cluj-Napoca.
            </p>
            <div className="space-y-1 pt-1 text-[12.5px] leading-relaxed text-ink-muted/90">
              <p className="font-semibold text-ink-foreground">AWD Auto Trade SRL</p>
              <p>Sediul social: Cluj-Napoca, Str. Beclean Nr. 3, Ap. 1</p>
              <p>J12/306/2022</p>
              <p>CUI: RO45508352</p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.17em] text-gold">Link-uri Utile</h3>
            <nav className="mt-5 flex flex-col space-y-2.5" aria-label="Link-uri utile">
              <Link to="/" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Acasă
              </Link>
              <Link to="/masini-disponibile" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Mașini Disponibile
              </Link>
              <Link to="/masini-la-comanda" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Mașini la Comandă
              </Link>
              <Link to="/finantare" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Finanțare
              </Link>
              <Link to="/beneficii-si-garantie" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Beneficii & Garanție
              </Link>
              <Link to="/despre-noi" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Despre Noi
              </Link>
              <Link to="/contact" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.17em] text-gold">Contact și Program</h3>
            <div className="mt-5 space-y-3.5">
              <a href="tel:0752228593" className="group flex min-h-6 items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-[14.5px] text-ink-muted transition-colors group-hover:text-ink-foreground">
                  0752 228 593
                </span>
              </a>
              <a href="tel:0752575616" className="group flex min-h-6 items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-[14.5px] text-ink-muted transition-colors group-hover:text-ink-foreground">
                  0752 575 616
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-[14.5px] leading-relaxed text-ink-muted">
                  Strada Plevnei 117, Cluj-Napoca, 400394
                </span>
              </div>
              <a href="mailto:contact@awdauto.ro" className="group flex min-h-6 items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-[14.5px] text-ink-muted transition-colors group-hover:text-ink-foreground">
                  contact@awdauto.ro
                </span>
              </a>
              <div className="space-y-1 border-t border-white/[0.08] pt-3.5 text-[12.5px] leading-relaxed text-ink-muted/90">
                <p>Luni - Vineri: 09:00 - 18:00</p>
                <p>Sâmbătă: 09:00 - 14:00</p>
                <p>Duminică: Închis</p>
              </div>
            </div>
          </div>

          {/* Legal and social */}
          <div>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.17em] text-gold">Legal și Social</h3>
            <div className="mt-5 flex flex-col space-y-2.5">
              <Link to="/termeni-conditii" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Termeni și Condiții
              </Link>
              <Link to="/politica-confidentialitate" className="text-[14.5px] text-ink-muted transition-colors hover:text-ink-foreground">
                Politica de Confidențialitate
              </Link>
              <a
                href="https://anpc.ro/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] leading-relaxed text-ink-muted transition-colors hover:text-ink-foreground"
              >
                Soluționarea litigiilor (ANPC)
              </a>
            </div>
            <div className="mt-5 flex gap-2.5">
              {SOCIAL_PROFILES.map((profile) => {
                const Icon = SOCIAL_ICONS[profile.id]

                return (
                  <a
                    key={profile.id}
                    href={profile.href}
                    className="grid h-11 w-11 place-items-center rounded-lg border border-white/[0.09] bg-white/[0.03] text-steel transition-colors hover:border-gold/40 hover:text-gold"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.ariaLabel}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.08] pt-7 text-[12px] text-ink-muted/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} AWD Auto. Toate drepturile rezervate.</p>
          <p>
            Dezvoltat de{" "}
            <a
              href="https://prezentareauto.maximfrancesco.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-foreground transition-colors hover:text-gold"
            >
              Maxim Francesco
            </a>
            <span className="mx-1.5 text-steel/40">|</span>
            <a href="tel:+40783117797" className="font-medium text-ink-foreground transition-colors hover:text-gold">
              +40783117797
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
