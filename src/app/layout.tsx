import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { TechMarquee } from "@/components/animations/TechMarquee";
import { Footer } from "@/components/footer/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { StickyCallButton } from "@/components/ui/StickyCallButton";
import "@/styles/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "CloverScale — Digital Agency",
  description:
    "Building digital experiences and growth strategies that move brands forward.",
  icons: {
    icon: "/images/brand/logo-transparent.png",
    shortcut: "/images/brand/logo-transparent.png",
    apple: "/images/brand/logo-transparent.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen overflow-x-hidden bg-[#050706] font-sans text-[14px] font-normal tracking-[-0.01em] text-white antialiased">
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <TechMarquee />
          <Footer />
          <StickyCallButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
