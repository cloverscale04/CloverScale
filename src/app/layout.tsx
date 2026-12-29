import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { TechMarquee } from "@/components/animations/TechMarquee";
import { AuthSessionProvider } from "@/components/auth/AuthSessionProvider";
import { Footer } from "@/components/footer/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { StickyCallButton } from "@/components/ui/StickyCallButton";
import { FACEBOOK_URL, INSTAGRAM_URL } from "@/data/navigation";
import "@/styles/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
});

const SITE_URL = "https://cloverscale.in";
const HOME_TITLE = "CloverScale | Digital Solutions That Drive Growth";
const HOME_DESCRIPTION =
  "CloverScale builds mobile apps, full-stack websites and Shopify stores, alongside AI automation, performance marketing and SEO solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${SITE_URL}/`,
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
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/images/brand/logo.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CloverScale",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/logo.png`,
        width: 1536,
        height: 1024,
      },
      sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "CloverScale",
      url: `${SITE_URL}/`,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen overflow-x-hidden bg-[#050706] font-sans text-[14px] font-normal tracking-[-0.01em] text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AuthSessionProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main>{children}</main>
            <TechMarquee />
            <Footer />
            <StickyCallButton />
          </SmoothScrollProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
