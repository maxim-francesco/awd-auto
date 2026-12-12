"use client"

import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Home, Car, ClipboardList, Wallet, Phone } from "lucide-react"

const navigation = [
  { name: "Acasă", href: "/", icon: Home },
  { name: "Stoc", href: "/masini-disponibile", icon: Car },
  { name: "La comandă", href: "/masini-la-comanda", icon: ClipboardList },
  { name: "Finanțare", href: "/finantare", icon: Wallet },
  { name: "Contact", href: "/contact", icon: Phone },
]

const MobileBottomNav = () => {
  const { pathname } = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleMenuState = (event: Event) => {
      setIsMenuOpen(Boolean((event as CustomEvent<{ open: boolean }>).detail?.open))
    }

    window.addEventListener("awd:mobile-menu", handleMenuState)
    return () => window.removeEventListener("awd:mobile-menu", handleMenuState)
  }, [])

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))

  if (isMenuOpen) return null

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#08090B]/95 backdrop-blur-md lg:hidden"
      aria-label="Acces rapid mobil"
    >
      <div className="mx-auto flex max-w-md items-stretch px-1 pb-[env(safe-area-inset-bottom)]">
        {navigation.map((item) => {
          const active = isActive(item.href)
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              to={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold leading-none transition-colors ${
                active ? "text-gold-soft" : "text-ink-secondary hover:text-ink-foreground"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.8} />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileBottomNav
