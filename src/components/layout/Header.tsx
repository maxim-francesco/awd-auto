"use client"

import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import awdLogo from "@/assets/awd_final.png"
import { Menu, X, Phone } from "lucide-react"

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname === path || location.pathname.startsWith(`${path}/`)

  const navigation = [
    { name: "Acasă", href: "/" },
    { name: "Mașini Disponibile", href: "/masini-disponibile" },
    { name: "Mașini la Comandă", href: "/masini-la-comanda" },
    { name: "Finanțare", href: "/finantare" },
    { name: "Beneficii & Garanție", href: "/beneficii-si-garantie" },
    { name: "Despre Noi", href: "/despre-noi" },
    { name: "Contact", href: "/contact" },
  ]

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("awd:mobile-menu", { detail: { open: isMobileMenuOpen } }))
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isMobileMenuOpen])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#08090B]/95 shadow-[0_8px_30px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md supports-[backdrop-filter]:bg-[#08090B]/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between gap-3 sm:h-20 lg:h-[84px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-md group"
            aria-label="AWD Auto, pagina principală"
          >
            <img
              src={awdLogo}
              alt="AWD Auto"
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-[1.03] lg:h-[60px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-5 whitespace-nowrap xl:flex xl:gap-6 2xl:gap-7"
            aria-label="Navigare principală"
          >
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative py-2.5 text-[15px] font-semibold tracking-[0.005em] transition-colors duration-200 whitespace-nowrap ${
                  isActive(item.href)
                    ? "text-gold-soft font-bold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <span className="absolute inset-x-0 bottom-0.5 h-[2px] rounded-full bg-gold" />
                )}
              </Link>
            ))}
          </nav>

          {/* Contact CTA + mobile menu button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden shrink-0 items-center sm:flex">
              <a
                href="tel:0752228593"
                className="btn-gold inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-bold text-ink shadow-sm"
              >
                <Phone className="h-[18px] w-[18px]" />
                <span>Sună-ne</span>
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="grid h-11 w-11 place-items-center rounded-lg text-white/80 transition-colors hover:bg-ink-raised hover:text-white focus:outline-none xl:hidden"
              aria-label={isMobileMenuOpen ? "Închide meniul" : "Deschide meniul"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-gold" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
              <span className="sr-only">Meniu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="animate-in slide-in-from-top-2 border-b border-white/[0.08] bg-[#08090B] px-4 pb-5 pt-1 duration-200 xl:hidden"
        >
          <nav className="space-y-1" aria-label="Navigare mobilă completă">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex min-h-12 items-center rounded-lg px-3 py-3 text-[16px] font-semibold transition-colors ${
                  isActive(item.href)
                    ? "border-l-2 border-gold bg-gold/[0.08] pl-2.5 text-gold-soft"
                    : "text-white/80 hover:bg-ink-raised hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-white/[0.08] pt-4">
            <a
              href="tel:0752228593"
              className="btn-gold flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[15px] font-bold text-ink"
            >
              <Phone className="h-[18px] w-[18px]" />
              <span>Sună-ne</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
