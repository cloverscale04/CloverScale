"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ShoppingCart, User, X } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ServicesDropdown } from "./ServicesDropdown";

/**
 * Floating centered agency navbar with scroll glassmorphism,
 * interactive Services dropdown, and responsive mobile drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.fromTo(
        navRef.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
      );
    },
    { scope: navRef },
  );

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3.5 transition-all duration-300 sm:h-16 sm:px-5",
          isScrolled || mobileMenuOpen
            ? "border border-white/15 bg-[#07140e]/80 shadow-[0_12px_36px_rgba(0,0,0,0.32)] backdrop-blur-xl"
            : "border border-white/10 bg-black/15 backdrop-blur-[2px]",
        )}
      >
        {/* Left: CloverScale Logo */}
        <Link
          href="/"
          aria-label="CloverScale Home"
          className="group relative flex shrink-0 items-center rounded-xl bg-white/95 px-2.5 py-1 shadow-sm ring-1 ring-black/5 transition-transform duration-200 hover:scale-[1.03]"
        >
          <Image
            src="/images/brand/logo-transparent.png"
            alt="CloverScale"
            width={1248}
            height={832}
            priority
            className="h-7 w-auto object-contain sm:h-8"
          />
        </Link>

        {/* Center: Desktop Navigation Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : false;

            if (item.hasDropdown) {
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      "group inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200",
                      servicesOpen
                        ? "bg-white/12 text-white"
                        : "text-white/85 hover:bg-white/8 hover:text-white",
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen ? "rotate-180 text-emerald-300" : "text-white/70",
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <ServicesDropdown
                    isOpen={servicesOpen}
                    onClose={() => setServicesOpen(false)}
                    variant="desktop"
                  />
                </li>
              );
            }

            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-white/80 hover:bg-white/8 hover:text-white",
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-emerald-400"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Account, Cart & Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/#account"
            aria-label="Account"
            title="Account"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/90 transition-all duration-200 hover:border-emerald-400/40 hover:bg-white/15 hover:text-white"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/#cart"
            aria-label="Shopping Cart"
            title="Shopping Cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/90 transition-all duration-200 hover:border-emerald-400/40 hover:bg-white/15 hover:text-white"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#07140e]/92 backdrop-blur-xl transition-all duration-300 lg:hidden",
          mobileMenuOpen
            ? "max-h-[80vh] opacity-100 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            : "pointer-events-none max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="space-y-1 p-4">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : false;

            if (item.hasDropdown) {
              return (
                <div key={item.label}>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        mobileServicesOpen ? "rotate-180 text-emerald-300" : "text-white/60",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <ServicesDropdown
                    isOpen={mobileServicesOpen}
                    onClose={() => {
                      setMobileServicesOpen(false);
                      setMobileMenuOpen(false);
                    }}
                    variant="mobile"
                  />
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
