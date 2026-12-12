import { FaFacebookF, FaTiktok, type IconType } from "react-icons/fa6"
import { SOCIAL_PROFILES, type SocialProfile } from "@/config/socialLinks"

const ICONS: Record<SocialProfile["id"], IconType> = {
  facebook: FaFacebookF,
  tiktok: FaTiktok,
}

/**
 * Discreet vertical social rail, fixed to the right edge only where the
 * viewport leaves a clear gutter beside the max-width content. At 1024–1359px
 * the rail would clip the right edge of cards and review text, so the profiles
 * live in the navigation drawer and footer instead. This also keeps the rail
 * clear of the WhatsApp action and the mobile bottom navigation.
 */
const FloatingSocialLinks = () => {
  if (SOCIAL_PROFILES.length === 0) return null

  return (
    <aside
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 min-[1360px]:block"
      aria-label="Urmărește-ne pe rețelele sociale"
    >
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/[0.10] bg-ink/95 shadow-[0_16px_44px_-26px_rgba(0,0,0,0.95)] backdrop-blur-md">
        {SOCIAL_PROFILES.map((profile, index) => {
          const Icon = ICONS[profile.id]

          return (
            <a
              key={profile.id}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={profile.ariaLabel}
              className={`group relative grid h-[46px] w-[46px] place-items-center text-ink-secondary transition-colors duration-200 hover:bg-white/[0.05] hover:text-gold focus-visible:bg-white/[0.05] focus-visible:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold ${
                index > 0 ? "border-t border-white/[0.08]" : ""
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-md border border-white/10 bg-ink-deep px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-ink-foreground opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                {profile.name}
              </span>
            </a>
          )
        })}
      </div>
    </aside>
  )
}

export default FloatingSocialLinks
