import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PLACEHOLDER_EMAIL,
} from "@/data/navigation";

export const DIRECT_CONTACT_DETAILS = {
  businessEmailLabel: PLACEHOLDER_EMAIL,
  businessEmailHref: `mailto:${PLACEHOLDER_EMAIL}`,
  socialLinks: [
    {
      id: "instagram",
      label: "Instagram",
      placeholderText: "@cloverscale04",
      href: INSTAGRAM_URL,
    },
    {
      id: "facebook",
      label: "Facebook",
      placeholderText: "CloverScale on Facebook",
      href: FACEBOOK_URL,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      placeholderText: "Coming soon.",
      href: "",
    },
  ],
} as const;

export const BUDGET_OPTIONS = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "3+ months / Planning ahead",
  "Ongoing retainer",
] as const;

export const REFERRAL_OPTIONS = [
  "Google Search",
  "Instagram",
  "LinkedIn",
  "Facebook",
  "Referral",
  "Other",
] as const;

export const NEXT_STEPS = [
  {
    step: "01",
    title: "Enquiry Review",
    description:
      "We carefully review your project brief, selected services, budget range, and target timeline.",
  },
  {
    step: "02",
    title: "Discovery Call",
    description:
      "We schedule a focused conversation to align on goals, technical scope, and growth priorities.",
  },
  {
    step: "03",
    title: "Tailored Proposal",
    description:
      "You receive a clear execution roadmap, milestone plan, and transparent project estimate.",
  },
] as const;
