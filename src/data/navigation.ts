export type ServiceIconKey =
  | "custom-website"
  | "fullstack-website"
  | "performance-marketing"
  | "social-media-marketing"
  | "shopify-development";

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ServiceItem {
  title: string;
  subtitle: string;
  href: string;
  icon: ServiceIconKey;
}

export const NAV_LINKS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services", hasDropdown: true },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    title: "Custom Website",
    subtitle: "Bespoke design systems & high-craft web experiences",
    href: "/#service-custom-website",
    icon: "custom-website",
  },
  {
    title: "Fullstack Website",
    subtitle: "Scalable web applications & modern backend architecture",
    href: "/#service-fullstack-website",
    icon: "fullstack-website",
  },
  {
    title: "Performance Marketing",
    subtitle: "Data-driven acquisition, paid media & ROI growth",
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
    title: "Shopify Development",
    subtitle: "High-converting custom storefronts & commerce builds",
    href: "/#service-shopify-development",
    icon: "shopify-development",
  },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/#privacy-policy" },
  { label: "Terms & Conditions", href: "/#terms-and-conditions" },
] as const;

export const PLACEHOLDER_EMAIL = "contact@cloverscale.placeholder";
