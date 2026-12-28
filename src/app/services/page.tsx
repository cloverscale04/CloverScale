import type { Metadata } from "next";
import { LiquidEmeraldBackdrop } from "@/components/animations/LiquidEmeraldBackdrop";
import { ServicesGrid } from "@/sections/services/ServicesGrid";
import { ServicesHero } from "@/sections/services/ServicesHero";

export const metadata: Metadata = {
  title: "Services — CloverScale",
  description:
    "Explore CloverScale's digital solutions across App Development, Full-Stack Web Development, Shopify & E-commerce, Performance Marketing, AI Automation, and SEO & Organic Growth.",
  alternates: {
    canonical: "https://cloverscale.in/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050706]">
      <LiquidEmeraldBackdrop />
      <ServicesHero />
      <ServicesGrid />
    </div>
  );
}
