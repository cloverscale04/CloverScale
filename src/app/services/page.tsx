import type { Metadata } from "next";
import Image from "next/image";
import { ServicesGrid } from "@/sections/services/ServicesGrid";
import { ServicesHero } from "@/sections/services/ServicesHero";

export const metadata: Metadata = {
  title: "Services — CloverScale",
  description:
    "Explore CloverScale's digital solutions across App Development, Full-Stack Web Development, Shopify & E-commerce, AI Automation, Performance Marketing, and Social Media Marketing.",
  alternates: {
    canonical: "https://cloverscale.in/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050706]">
      {/* Full-page responsive background.png extending seamlessly across all viewports */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <Image
          src="/images/services/background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050706]/70 via-[#050706]/55 to-[#050706]/85" />
      </div>

      <ServicesHero />
      <ServicesGrid />
    </div>
  );
}
