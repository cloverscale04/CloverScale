"use client";

import {
  type FocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ShoppingCart, User, X } from "lucide-react";
import { type DropdownKey, NAV_LINKS } from "@/data/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ContactDropdown } from "./ContactDropdown";
import { ServicesDropdown } from "./ServicesDropdown";

const DROPDOWN_LABELS: Record<DropdownKey, string> = {
  services: "Services",
  contact: "Contact Us",
};

/**
 * Floating centered agency navbar with scroll glassmorphism,
 * fluid Codeforces-inspired sliding hover indicator, interactive
 * Services & Contact Us dropdowns, and responsive mobile drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Partial<Record<string, HTMLLIElement | null>>>({});
  const triggerRefs = useRef<Partial<Record<DropdownKey, HTMLButtonElement | null>>>({});
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const indicatorShownRef = useRef(false);
  const hoveredLabelRef = useRef<string | null>(null);
  const openDropdownRef = useRef<DropdownKey | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOpenDropdown, setMobileOpenDropdown] =
    useState<DropdownKey | null>(null);

  useEffect(() => {
    openDropdownRef.current = openDropdown;
  }, [openDropdown]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const moveIndicatorTo = useCallback((label: string) => {
    const el = indicatorRef.current;
    const item = itemRefs.current[label];
    if (!el || !item) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const left = item.offsetLeft;
    const width = item.offsetWidth;

    if (!indicatorShownRef.current || prefersReducedMotion) {
      el.style.transition = "none";
      el.style.transform = `translate3d(${left}px, 0, 0)`;
      el.style.width = `${width}px`;
      void el.offsetWidth;
      el.style.transition = "";
      el.style.opacity = "1";
    } else {
      el.style.transform = `translate3d(${left}px, 0, 0)`;
      el.style.width = `${width}px`;
      el.style.opacity = "1";
    }

    indicatorShownRef.current = true;
  }, []);

  const hideIndicator = useCallback(() => {
    const el = indicatorRef.current;
    if (!el) return;
    el.style.opacity = "0";
    indicatorShownRef.current = false;
  }, []);

  const syncIndicatorFallback = useCallback(() => {
    if (hoveredLabelRef.current) {
      moveIndicatorTo(hoveredLabelRef.current);
      return;
    }
    const activeDropdown = openDropdownRef.current;
    if (activeDropdown) {
      moveIndicatorTo(DROPDOWN_LABELS[activeDropdown]);
      return;
    }
    hideIndicator();
  }, [hideIndicator, moveIndicatorTo]);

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
        const previousDropdown = openDropdownRef.current;
        clearCloseTimer();
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setMobileOpenDropdown(null);
        if (previousDropdown) {
          triggerRefs.current[previousDropdown]?.focus();
        } else if (!hoveredLabelRef.current) {
          hideIndicator();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        clearCloseTimer();
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setMobileOpenDropdown(null);
        hoveredLabelRef.current = null;
        hideIndicator();
      }
    };

    const onResize = () => {
      syncIndicatorFallback();
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      clearCloseTimer();
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [clearCloseTimer, hideIndicator, syncIndicatorFallback]);

  const openDropdownMenu = (key: DropdownKey) => {
    clearCloseTimer();
    openDropdownRef.current = key;
    setOpenDropdown(key);
    moveIndicatorTo(DROPDOWN_LABELS[key]);
  };

  const scheduleCloseDropdown = (key: DropdownKey) => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      const current = openDropdownRef.current;
      const next = current === key ? null : current;
      if (current === key) {
        openDropdownRef.current = null;
        setOpenDropdown(null);
      }
      if (next === null && !hoveredLabelRef.current) {
        hideIndicator();
      } else if (next) {
        moveIndicatorTo(DROPDOWN_LABELS[next]);
      }
    }, 140);
  };

  const closeDesktopDropdown = () => {
    clearCloseTimer();
    openDropdownRef.current = null;
    setOpenDropdown(null);
    if (!hoveredLabelRef.current) {
      hideIndicator();
    }
  };

  const handleListMouseLeave = () => {
    hoveredLabelRef.current = null;
    if (openDropdownRef.current) {
      moveIndicatorTo(DROPDOWN_LABELS[openDropdownRef.current]);
    } else {
      hideIndicator();
    }
  };

  const handleDropdownBlur = (
    key: DropdownKey,
    e: FocusEvent<HTMLLIElement>,
  ) => {
    const nextFocused = e.relatedTarget as Node | null;
    if (nextFocused && e.currentTarget.contains(nextFocused)) {
      return;
    }
    setOpenDropdown((current) => (current === key ? null : current));
    if (!hoveredLabelRef.current && (!nextFocused || !listRef.current?.contains(nextFocused))) {
      hideIndicator();
    }
  };

  const getEnabledMenuItems = (container: HTMLElement | null) => {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll<HTMLElement>(
        '[role="menuitem"]:not([aria-disabled="true"])',
      ),
    );
  };

  const handleTriggerKeyDown = (
    key: DropdownKey,
    e: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openDropdownMenu(key);
      const li = itemRefs.current[DROPDOWN_LABELS[key]] ?? null;
      requestAnimationFrame(() => {
        const items = getEnabledMenuItems(li);
        if (items.length === 0) return;
        const target =
          e.key === "ArrowUp" ? items[items.length - 1] : items[0];
        target?.focus();
      });
    }
  };

  const handleMenuKeyDown = (
    key: DropdownKey,
    e: ReactKeyboardEvent<HTMLLIElement>,
  ) => {
    if (openDropdown !== key) return;
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;

    const active = document.activeElement as HTMLElement | null;
    if (!active || active.getAttribute("role") !== "menuitem") return;

    const items = getEnabledMenuItems(e.currentTarget);
    if (items.length === 0) return;

    e.preventDefault();
    const index = items.indexOf(active);

    if (e.key === "Home") {
      items[0]?.focus();
    } else if (e.key === "End") {
      items[items.length - 1]?.focus();
    } else if (e.key === "ArrowDown") {
      items[(index + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      items[(index - 1 + items.length) % items.length]?.focus();
    }
  };

  const renderDesktopDropdown = (key: DropdownKey) => {
    const isOpen = openDropdown === key;
    if (key === "services") {
      return (
        <ServicesDropdown
          isOpen={isOpen}
          onClose={closeDesktopDropdown}
          variant="desktop"
        />
      );
    }
    return (
      <ContactDropdown
        isOpen={isOpen}
        onClose={closeDesktopDropdown}
        variant="desktop"
      />
    );
  };

  const renderMobileDropdown = (key: DropdownKey) => {
    const isOpen = mobileOpenDropdown === key;
    const onClose = () => {
      setMobileOpenDropdown(null);
      setMobileMenuOpen(false);
    };

    if (key === "services") {
      return (
        <ServicesDropdown
          isOpen={isOpen}
          onClose={onClose}
          variant="mobile"
        />
      );
    }
    return (
      <ContactDropdown
        isOpen={isOpen}
        onClose={onClose}
        variant="mobile"
      />
    );
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6"
    >
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3.5 transition-all duration-300 motion-reduce:transition-none sm:h-16 sm:px-5",
          isScrolled || mobileMenuOpen
            ? "border border-white/15 bg-[#07140e]/80 shadow-[0_12px_36px_rgba(0,0,0,0.32)] backdrop-blur-xl"
            : "border border-white/10 bg-black/15 backdrop-blur-[2px]",
        )}
      >
        {/* Left: CloverScale Logo */}
        <Link
          href="/"
          aria-label="CloverScale Home"
          className="group relative flex shrink-0 items-center rounded-xl bg-white/95 px-2.5 py-1 shadow-sm ring-1 ring-black/5 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none"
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

        {/* Center: Desktop Navigation Links with fluid sliding hover indicator */}
        <ul
          ref={listRef}
          onMouseLeave={handleListMouseLeave}
          className="relative hidden items-center gap-1 lg:flex"
        >
          {/* Single shared Codeforces-inspired sliding highlight */}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              width: 0,
              transform: "translate3d(0, 0, 0)",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 z-0 rounded-full bg-white/[0.11] ring-1 ring-white/10 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          >
            <span className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-emerald-400/85" />
          </span>

          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : false;
            const dropdownKey = item.dropdown;

            if (dropdownKey) {
              const isOpen = openDropdown === dropdownKey;
              return (
                <li
                  key={item.label}
                  ref={(el) => {
                    itemRefs.current[item.label] = el;
                  }}
                  className="relative z-10"
                  onMouseEnter={() => {
                    hoveredLabelRef.current = item.label;
                    openDropdownMenu(dropdownKey);
                  }}
                  onMouseLeave={() => {
                    hoveredLabelRef.current = null;
                    scheduleCloseDropdown(dropdownKey);
                  }}
                  onBlur={(e) => handleDropdownBlur(dropdownKey, e)}
                  onKeyDown={(e) => handleMenuKeyDown(dropdownKey, e)}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[dropdownKey] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onFocus={() => moveIndicatorTo(item.label)}
                    onClick={() => {
                      if (isOpen) {
                        closeDesktopDropdown();
                      } else {
                        openDropdownMenu(dropdownKey);
                      }
                    }}
                    onKeyDown={(e) => handleTriggerKeyDown(dropdownKey, e)}
                    className={cn(
                      "group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none",
                      isOpen
                        ? "text-white"
                        : "text-white/85 hover:text-white",
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200 ease-out motion-reduce:transition-none",
                        isOpen
                          ? "rotate-180 text-emerald-300"
                          : "text-white/70 group-hover:text-white/90",
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {renderDesktopDropdown(dropdownKey)}
                </li>
              );
            }

            return (
              <li
                key={item.label}
                ref={(el) => {
                  itemRefs.current[item.label] = el;
                }}
                className="relative z-10"
                onMouseEnter={() => {
                  hoveredLabelRef.current = item.label;
                  if (openDropdownRef.current) {
                    clearCloseTimer();
                    openDropdownRef.current = null;
                    setOpenDropdown(null);
                  }
                  moveIndicatorTo(item.label);
                }}
              >
                <Link
                  href={item.href}
                  onFocus={() => moveIndicatorTo(item.label)}
                  onBlur={(e) => {
                    const next = e.relatedTarget as Node | null;
                    if (!next || !listRef.current?.contains(next)) {
                      hideIndicator();
                    }
                  }}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none",
                    isActive
                      ? "text-white"
                      : "text-white/80 hover:text-white",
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
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/90 transition-all duration-200 hover:border-emerald-400/40 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/#cart"
            aria-label="Shopping Cart"
            title="Shopping Cart"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/90 transition-all duration-200 hover:border-emerald-400/40 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen((prev) => {
                if (prev) setMobileOpenDropdown(null);
                return !prev;
              });
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none lg:hidden"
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
        aria-hidden={!mobileMenuOpen}
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[#07140e]/92 backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none lg:hidden",
          mobileMenuOpen
            ? "visible max-h-[80vh] opacity-100 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            : "invisible pointer-events-none max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="space-y-1 p-4">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : false;
            const dropdownKey = item.dropdown;

            if (dropdownKey) {
              const isOpen = mobileOpenDropdown === dropdownKey;
              return (
                <div key={item.label}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setMobileOpenDropdown((prev) =>
                        prev === dropdownKey ? null : dropdownKey,
                      )
                    }
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
                        isOpen
                          ? "rotate-180 text-emerald-300"
                          : "text-white/60",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {renderMobileDropdown(dropdownKey)}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  setMobileOpenDropdown(null);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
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
