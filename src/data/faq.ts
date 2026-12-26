export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "services-offered",
    question: "What services does CloverScale provide?",
    answer:
      "We focus on six core capabilities: App Development, Full-Stack Web Development, Shopify & E-commerce Development (including custom e-commerce integrations), Performance Marketing, Social Media Marketing, and SEO & Organic Growth.",
  },
  {
    id: "shopify-integrations",
    question: "Do you handle custom Shopify builds and e-commerce integrations?",
    answer:
      "Yes. Our Shopify & E-commerce Development service covers bespoke storefront design, custom theme engineering, checkout optimization, and third-party e-commerce integrations tailored to your operations.",
  },
  {
    id: "project-process",
    question: "How does a typical project with CloverScale work?",
    answer:
      "Every engagement begins with a discovery call to align on goals, scope, and technical requirements. From there, we move through strategy and architecture, design and development in focused milestones, and rigorous QA before launch.",
  },
  {
    id: "combined-dev-marketing",
    question: "Can we combine web or app development with marketing and SEO?",
    answer:
      "Yes. Many clients pair Full-Stack Web or Shopify Development with Performance Marketing, Social Media Marketing, and SEO & Organic Growth so the product experience and acquisition strategy work together from day one.",
  },
  {
    id: "timelines",
    question: "How long does it take to launch a website or application?",
    answer:
      "Timelines depend on scope and complexity. After our initial discovery session, we provide a clear milestone schedule with transparent deliverables before any work begins.",
  },
  {
    id: "get-started",
    question: "How do we start a conversation with your team?",
    answer:
      "Reach out via email at connect@cloverscale.in with a brief overview of your goals and timeline, and our team will follow up to schedule an introductory call.",
  },
] as const;
