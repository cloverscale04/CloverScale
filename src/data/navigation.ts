export type ServiceIconKey =
  | "app-development"
  | "fullstack-web-development"
  | "shopify-ecommerce-development"
  | "performance-marketing"
  | "social-media-marketing"
  | "seo-organic-growth";

export type ContactIconKey = "instagram" | "facebook" | "linkedin" | "email";

export type DropdownKey = "services" | "contact";

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdown?: DropdownKey;
}

export interface ServiceItem {
  title: string;
  subtitle: string;
  href: string;
  icon: ServiceIconKey;
}

export interface ContactItem {
  title: string;
  subtitle: string;
  href?: string;
  icon: ContactIconKey;
  external?: boolean;
  disabled?: boolean;
}

export const PLACEHOLDER_EMAIL = "connect@cloverscale.in";
export const INSTAGRAM_URL = "https://www.instagram.com/cloverscale04/";
export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61595310337735#";

export const NAV_LINKS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  {
    label: "Services",
    href: "/#services",
    hasDropdown: true,
    dropdown: "services",
  },
  { label: "Portfolio", href: "/#portfolio" },
  {
    label: "Contact Us",
    href: "/#contact",
    hasDropdown: true,
    dropdown: "contact",
  },
] as const;

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    title: "App Development",
    subtitle: "Native & cross-platform mobile and web applications",
    href: "/#service-app-development",
    icon: "app-development",
  },
  {
    title: "Full-Stack Web Development",
    subtitle: "Custom websites, scalable web apps & modern architecture",
    href: "/#service-fullstack-web-development",
    icon: "fullstack-web-development",
  },
  {
    title: "Shopify & E-commerce Development",
    subtitle: "Custom storefronts, checkout flows & e-commerce integrations",
    href: "/#service-shopify-ecommerce-development",
    icon: "shopify-ecommerce-development",
  },
  {
    title: "Performance Marketing",
    subtitle: "Data-driven acquisition, paid media & measurable ROI growth",
    href: "/#service-performance-marketing",
    icon: "performance-marketing",
  },
  {
    title: "Social Media Marketing",
    subtitle: "Strategic content, brand voice & audience growth",
    href: "/#service-social-media-marketing",
    icon: "social-media-marketing",
  },
  {
    title: "SEO & Organic Growth",
    subtitle: "Technical SEO, content strategy & sustainable search visibility",
    href: "/#service-seo-organic-growth",
    icon: "seo-organic-growth",
  },
] as const;

export const CONTACT_LIST: readonly ContactItem[] = [
  {
    title: "Instagram",
    subtitle: "Follow our latest updates and creative work.",
    href: INSTAGRAM_URL,
    icon: "instagram",
    external: true,
  },
  {
    title: "Facebook",
    subtitle: "Connect with CloverScale on Facebook.",
    href: FACEBOOK_URL,
    icon: "facebook",
    external: true,
  },
  {
    title: "LinkedIn",
    subtitle: "Coming soon.",
    icon: "linkedin",
    disabled: true,
  },
  {
    title: "Email",
    subtitle: PLACEHOLDER_EMAIL,
    href: `mailto:${PLACEHOLDER_EMAIL}`,
    icon: "email",
  },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/#privacy-policy" },
  { label: "Terms & Conditions", href: "/#terms-and-conditions" },
] as const;
