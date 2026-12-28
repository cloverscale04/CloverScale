import type { Metadata } from "next";
import { AboutClosingSection } from "@/sections/about/AboutClosingSection";
import { AboutHero } from "@/sections/about/AboutHero";
import { CapabilitiesSection } from "@/sections/about/CapabilitiesSection";
import { FoundersSection } from "@/sections/about/FoundersSection";
import { HowItWorksSection } from "@/sections/about/HowItWorksSection";
import { WorkShowcaseSection } from "@/sections/about/WorkShowcaseSection";

export const metadata: Metadata = {
  title: "About Us — CloverScale",
  description:
    "Meet Nikhil Singh and K Vaibhav, the founders behind CloverScale, and explore the products, storefronts, and engineering that shape our work.",
  alternates: {
    canonical: "https://cloverscale.in/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FoundersSection />
      <WorkShowcaseSection />
      <CapabilitiesSection />
      <HowItWorksSection />
      <AboutClosingSection />
    </>
  );
}
