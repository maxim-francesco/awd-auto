export interface SocialProfile {
  id: "facebook" | "tiktok";
  name: string;
  href: string;
  ariaLabel: string;
}

/**
 * Official AWD Auto Cluj-Napoca profiles.
 * Verified against the dealership's own website, Facebook page and TikTok
 * profile (bio links to www.awdauto.ro). Instagram is intentionally absent:
 * the dealership does not use it.
 */
export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "facebook",
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100063581410840",
    ariaLabel: "Pagina de Facebook AWD Auto Cluj-Napoca (se deschide într-o filă nouă)",
  },
  {
    id: "tiktok",
    name: "TikTok",
    href: "https://www.tiktok.com/@awd.auto",
    ariaLabel: "Contul de TikTok AWD Auto Cluj-Napoca (se deschide într-o filă nouă)",
  },
];
