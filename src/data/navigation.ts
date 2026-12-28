export type ServiceIconKey =
  | "app-development"
  | "fullstack-web-development"
  | "shopify-ecommerce"
  | "performance-marketing"
  | "ai-automation"
  | "seo-organic-growth"
  | "social-media-marketing";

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
  comingSoon?: boolean;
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
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595310337735#";

export const NAV_LINKS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    hasDropdown: true,
    dropdown: "services",
  },
  {
    label: "Contact Us",
    href: "/contact",
    hasDropdown: true,
    dropdown: "contact",
  },
] as const;

export const SERVICES_LIST: readonly ServiceItem[] = [
  {
    title: "App Development",
    subtitle: "Mobile applications built around real business needs",
    href: "/services/app-development",
    icon: "app-development",
  },
  {
    title: "Full-Stack Web Development",
    subtitle: "Powerful websites and web applications, built end to end",
    href: "/services/fullstack-web-development",
    icon: "fullstack-web-development",
  },
  {
    title: "Shopify & E-commerce",
    subtitle: "Custom storefronts and seamless e-commerce experiences",
    href: "/services/shopify-ecommerce",
    icon: "shopify-ecommerce",
  },
  {
    title: "Performance Marketing",
    subtitle: "Data-driven Google and Meta advertising campaigns",
    href: "/services/performance-marketing",
    icon: "performance-marketing",
  },
  {
    title: "AI Automation",
    subtitle: "Intelligent automation for workflows and operations",
    href: "/services/ai-automation",
    icon: "ai-automation",
  },
  {
    title: "SEO & Organic Growth",
    subtitle: "Building search visibility and sustainable organic discovery",
    href: "/services/seo-organic-growth",
    icon: "seo-organic-growth",
  },
  {
    title: "Social Media Marketing",
    subtitle: "Creative content and social strategy — Coming Soon",
    href: "/services/social-media-marketing",
    icon: "social-media-marketing",
    comingSoon: true,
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
