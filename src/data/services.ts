export interface ServiceDetail {
  number: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  width: number;
  height: number;
  comingSoon?: boolean;
}

export const SERVICES_DATA: readonly ServiceDetail[] = [
  {
    number: "01",
    slug: "app-development",
    title: "App Development",
    description: "Mobile applications built around real business needs.",
    image: "/images/services/app-development.png",
    width: 1672,
    height: 941,
  },
  {
    number: "02",
    slug: "fullstack-web-development",
    title: "Full-Stack Web Development",
    description: "Powerful websites and web applications, built end to end.",
    image: "/images/services/fullstack-web-development.png",
    width: 1672,
    height: 941,
  },
  {
    number: "03",
    slug: "shopify-ecommerce",
    title: "Shopify & E-commerce",
    description: "Custom storefronts and seamless e-commerce experiences.",
    image: "/images/services/shopify-ecommerce.jpeg",
    width: 1600,
    height: 901,
  },
  {
    number: "04",
    slug: "performance-marketing",
    title: "Performance Marketing",
    description: "Data-driven Google and Meta advertising campaigns.",
    image: "/images/services/performance-marketing.png",
    width: 1672,
    height: 941,
  },
  {
    number: "05",
    slug: "ai-automation",
    title: "AI Automation",
    description:
      "Intelligent automation to simplify workflows and business operations.",
    image: "/images/services/ai-automation.png",
    width: 1672,
    height: 941,
  },
  {
    number: "06",
    slug: "seo-organic-growth",
    title: "SEO & Organic Growth",
    description: "Building search visibility and sustainable organic discovery.",
    image: "/images/services/seo-organic-growth.png",
    width: 1672,
    height: 941,
  },
  {
    number: "07",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "Building brand presence through creative content and social strategy.",
    image: "/images/services/social-media-marketing.jpeg",
    width: 1600,
    height: 900,
    comingSoon: true,
  },
] as const;

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
