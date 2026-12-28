import type { Metadata } from "next";
import { FaqSection } from "@/sections/home/FaqSection";
import { Hero } from "@/sections/home/Hero";

export const metadata: Metadata = {
  title: "CloverScale | Digital Solutions That Drive Growth",
  description:
    "CloverScale builds mobile apps, full-stack websites and Shopify stores, alongside AI automation, performance marketing and SEO solutions.",
  alternates: {
    canonical: "https://cloverscale.in/",
  },
  openGraph: {
    title: "CloverScale | Digital Solutions That Drive Growth",
    description:
      "CloverScale builds mobile apps, full-stack websites and Shopify stores, alongside AI automation, performance marketing and SEO solutions.",
    url: "https://cloverscale.in/",
    siteName: "CloverScale",
    type: "website",
    images: [
      {
        url: "/images/brand/logo.png",
        width: 1536,
        height: 1024,
        alt: "CloverScale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CloverScale | Digital Solutions That Drive Growth",
    description:
      "CloverScale builds mobile apps, full-stack websites and Shopify stores, alongside AI automation, performance marketing and SEO solutions.",
    images: ["/images/brand/logo.png"],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FaqSection />
    </>
  );
}
