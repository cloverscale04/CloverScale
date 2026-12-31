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
import { useSession } from "next-auth/react";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { type DropdownKey, NAV_LINKS } from "@/data/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ContactDropdown } from "./ContactDropdown";
import { ServicesDropdown } from "./ServicesDropdown";

const DROPDOWN_LABELS: Record<DropdownKey, string> = {
  services: "Services",
  contact: "Contact Us",
};

function getActiveNavLabel(pathname: string, hash: string): string | null {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const normalizedHash = hash.toLowerCase();

  // Match dedicated non-root routes (including nested paths) first.
  for (const item of NAV_LINKS) {
    if (item.href === "/" || item.href.startsWith("/#")) continue;
    const itemPath = item.href.replace(/\/+$/, "");
    if (
      normalizedPath === itemPath ||
      normalizedPath.startsWith(`${itemPath}/`)
    ) {
      return item.label;
    }
  }

  // Handle section/hash navigation on the homepage (e.g. "/#about", "/#service-*").
  if (normalizedPath === "/") {
    if (normalizedHash) {
      if (normalizedHash.startsWith("#service-")) {
        return "Services";
      }
      const matchedHash = NAV_LINKS.find(
        (item) =>
          item.href.startsWith("/#") &&
          item.href.slice(1).toLowerCase() === normalizedHash,
      );
      if (matchedHash) return matchedHash.label;
    }
    return "Home";
  }

  for (const item of NAV_LINKS) {
    if (!item.href.startsWith("/#")) continue;
    const segment = item.href.slice(2).toLowerCase();
    if (
      normalizedPath === `/${segment}` ||
      normalizedPath.startsWith(`/${segment}/`)
    ) {
      return item.label;
    }
  }

  return null;
}

/**
 * Floating centered agency navbar with scroll glassmorphism,
 * fluid Codeforces-inspired sliding hover indicator, interactive
 * Services & Contact Us dropdowns, and responsive mobile drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const { data: session, status: sessionStatus } = useSession();
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Partial<Record<string, HTMLLIElement | null>>>({});
  const triggerRefs = useRef<Partial<Record<DropdownKey, HTMLElement | null>>>({});
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const indicatorShownRef = useRef(false);
  const springRef = useRef({
    left: 0,
    right: 0,
    leftVel: 0,
    rightVel: 0,
    targetLeft: 0,
    targetRight: 0,
    movingRight: true,
    kLead: 300,
    zetaLead: 0.72,
    kTrail: 185,
    zetaTrail: 0.78,
    maxLeadOver: 6,
    maxTrailOver: 6,
    opacity: 0,
    targetOpacity: 0,
    lastMoveTime: 0,
    tickerActive: false,
  });
  const hoveredLabelRef = useRef<string | null>(null);
  const openDropdownRef = useRef<DropdownKey | null>(null);
  const activeLabelRef = useRef<string | null>(null);
  const hasInitializedActiveRef = useRef(false);

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOpenDropdown, setMobileOpenDropdown] =
    useState<DropdownKey | null>(null);

  const activeLabel = getActiveNavLabel(pathname, activeHash);

  useEffect(() => {
    openDropdownRef.current = openDropdown;
  }, [openDropdown]);

  useEffect(() => {
    activeLabelRef.current = activeLabel;
  }, [activeLabel]);

  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const applyIndicator = useCallback(() => {
    const el = indicatorRef.current;
    if (!el) return;

    const s = springRef.current;
    const renderLeft = Math.min(s.left, s.right);
    const width = Math.max(0, Math.abs(s.right - s.left));
    const baseWidth = Math.max(1, s.targetRight - s.targetLeft);
    const stretchRatio = (width - baseWidth) / baseWidth;

    // Stretch thin horizontally while flying; subtly bulge vertically during impact squash.
    const scaleY =
      stretchRatio >= 0
        ? 1 - Math.min(0.11, stretchRatio * 0.055)
        : 1 + Math.min(0.08, -stretchRatio * 0.16);

    el.style.transform = `translate3d(${renderLeft.toFixed(2)}px, 0, 0) scaleY(${scaleY.toFixed(3)})`;
    el.style.width = `${width.toFixed(2)}px`;
    el.style.opacity = s.opacity.toFixed(3);
  }, []);

  const stepSpringRef = useRef<(() => void) | null>(null);

  const stopSpringTicker = useCallback(() => {
    const s = springRef.current;
    if (s.tickerActive && stepSpringRef.current) {
      gsap.ticker.remove(stepSpringRef.current);
      s.tickerActive = false;
    }
  }, []);

  const ensureSpringTicker = useCallback(() => {
    const s = springRef.current;
    if (s.tickerActive) return;

    if (!stepSpringRef.current) {
      stepSpringRef.current = () => {
        const sp = springRef.current;
        const frameDt = Math.min(0.032, gsap.ticker.deltaRatio(60) / 60);
        const steps = Math.max(1, Math.ceil(frameDt / 0.008));
        const dt = frameDt / steps;

        const kL = sp.movingRight ? sp.kTrail : sp.kLead;
        const zL = sp.movingRight ? sp.zetaTrail : sp.zetaLead;
        const kR = sp.movingRight ? sp.kLead : sp.kTrail;
        const zR = sp.movingRight ? sp.zetaLead : sp.zetaTrail;
        const cL = 2 * zL * Math.sqrt(kL);
        const cR = 2 * zR * Math.sqrt(kR);

        for (let i = 0; i < steps; i++) {
          sp.leftVel += (kL * (sp.targetLeft - sp.left) - cL * sp.leftVel) * dt;
          sp.left += sp.leftVel * dt;

          sp.rightVel +=
            (kR * (sp.targetRight - sp.right) - cR * sp.rightVel) * dt;
          sp.right += sp.rightVel * dt;

          // Cushion overshoot within safe bounds without killing the rebound feel.
          if (sp.movingRight) {
            const leadMax = sp.targetRight + sp.maxLeadOver;
            if (sp.right > leadMax) {
              sp.right = leadMax;
              if (sp.rightVel > 0) sp.rightVel *= 0.2;
            }
            const trailMax = sp.targetLeft + sp.maxTrailOver;
            if (sp.left > trailMax) {
              sp.left = trailMax;
              if (sp.leftVel > 0) sp.leftVel *= 0.2;
            }
          } else {
            const leadMin = sp.targetLeft - sp.maxLeadOver;
            if (sp.left < leadMin) {
              sp.left = leadMin;
              if (sp.leftVel < 0) sp.leftVel *= 0.2;
            }
            const trailMin = sp.targetRight - sp.maxTrailOver;
            if (sp.right < trailMin) {
              sp.right = trailMin;
              if (sp.rightVel < 0) sp.rightVel *= 0.2;
            }
          }
        }

        const fadeRate = sp.targetOpacity > sp.opacity ? 16 : 11;
        sp.opacity +=
          (sp.targetOpacity - sp.opacity) * (1 - Math.exp(-fadeRate * frameDt));

        const edgesSettled =
          Math.abs(sp.left - sp.targetLeft) < 0.08 &&
          Math.abs(sp.right - sp.targetRight) < 0.08 &&
          Math.abs(sp.leftVel) < 0.5 &&
          Math.abs(sp.rightVel) < 0.5;
        const opacitySettled = Math.abs(sp.opacity - sp.targetOpacity) < 0.005;

        if (edgesSettled) {
          sp.left = sp.targetLeft;
          sp.right = sp.targetRight;
          sp.leftVel = 0;
          sp.rightVel = 0;
        }
        if (opacitySettled) {
          sp.opacity = sp.targetOpacity;
        }

        applyIndicator();

        if (edgesSettled && opacitySettled && stepSpringRef.current) {
          gsap.ticker.remove(stepSpringRef.current);
          sp.tickerActive = false;
        }
      };
    }

    gsap.ticker.add(stepSpringRef.current);
    s.tickerActive = true;
  }, [applyIndicator]);

  const snapIndicatorTo = useCallback(
    (label: string, opacity = 1) => {
      const item = itemRefs.current[label];
      if (!item) return;

      stopSpringTicker();
      const targetLeft = item.offsetLeft;
      const targetWidth = item.offsetWidth;
      const s = springRef.current;
      s.left = targetLeft;
      s.right = targetLeft + targetWidth;
      s.leftVel = 0;
      s.rightVel = 0;
      s.targetLeft = targetLeft;
      s.targetRight = targetLeft + targetWidth;
      s.opacity = opacity;
      s.targetOpacity = opacity;
      indicatorShownRef.current = opacity > 0;
      applyIndicator();
    },
    [applyIndicator, stopSpringTicker],
  );

  const moveIndicatorTo = useCallback(
    (label: string) => {
      const el = indicatorRef.current;
      const item = itemRefs.current[label];
      if (!el || !item) return;

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const targetLeft = item.offsetLeft;
      const targetWidth = item.offsetWidth;
      const targetRight = targetLeft + targetWidth;

      if (prefersReducedMotion) {
        snapIndicatorTo(label, 1);
        return;
      }

      const s = springRef.current;
      const now = performance.now();
      const wasHidden = !indicatorShownRef.current && s.opacity <= 0.08;

      if (wasHidden) {
        // First appearance: anchor under hovered item and smoothly reveal.
        s.left = targetLeft;
        s.right = targetRight;
        s.leftVel = 0;
        s.rightVel = 0;
        s.targetLeft = targetLeft;
        s.targetRight = targetRight;
        s.targetOpacity = 1;
        s.lastMoveTime = now;
        indicatorShownRef.current = true;
        applyIndicator();
        ensureSpringTicker();
        return;
      }

      // Measure hover travel speed and distance to scale momentum, overshoot, and recoil.
      const currentCenter = (s.left + s.right) * 0.5;
      const targetCenter = (targetLeft + targetRight) * 0.5;
      const distance = Math.abs(targetCenter - currentCenter);

      if (distance < 1) {
        s.targetLeft = targetLeft;
        s.targetRight = targetRight;
        s.targetOpacity = 1;
        s.lastMoveTime = now;
        indicatorShownRef.current = true;
        ensureSpringTicker();
        return;
      }

      const movingRight = targetCenter > currentCenter;
      const elapsed = s.lastMoveTime
        ? Math.max(0.035, (now - s.lastMoveTime) / 1000)
        : 0.4;
      const cursorSpeed = distance / elapsed;

      const speedFactor = Math.max(0, Math.min(1, (cursorSpeed - 120) / 1400));
      const distanceFactor = Math.max(0, Math.min(1, distance / 320));
      const momentum = Math.max(
        0,
        Math.min(1, speedFactor * 0.65 + distanceFactor * 0.45),
      );

      s.targetLeft = targetLeft;
      s.targetRight = targetRight;
      s.movingRight = movingRight;
      s.targetOpacity = 1;
      s.lastMoveTime = now;

      // Underdamped leading spring shoots past destination; softer trailing spring
      // lags during approach, then catches up to create subtle impact squash & recoil.
      s.kLead = 300 + momentum * 80;
      s.zetaLead = 0.72 - momentum * 0.22;
      s.kTrail = 185 + momentum * 30;
      s.zetaTrail = 0.78 - momentum * 0.12;
      s.maxLeadOver = 5 + momentum * 9;
      s.maxTrailOver = Math.min(s.maxLeadOver, targetWidth * 0.14);

      // Preserve existing velocity when retargeting mid-flight and add a subtle directional kick.
      const kick = 40 + momentum * 190;
      const maxVel = 1800;
      if (movingRight) {
        s.rightVel = Math.max(-maxVel, Math.min(maxVel, s.rightVel + kick));
        s.leftVel = Math.max(-maxVel, Math.min(maxVel, s.leftVel + kick * 0.2));
      } else {
        s.leftVel = Math.max(-maxVel, Math.min(maxVel, s.leftVel - kick));
        s.rightVel = Math.max(
          -maxVel,
          Math.min(maxVel, s.rightVel - kick * 0.2),
        );
      }

      indicatorShownRef.current = true;
      ensureSpringTicker();
    },
    [applyIndicator, ensureSpringTicker, snapIndicatorTo],
  );

  const hideIndicator = useCallback(() => {
    const el = indicatorRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    indicatorShownRef.current = false;
    const s = springRef.current;

    if (prefersReducedMotion) {
      stopSpringTicker();
      s.opacity = 0;
      s.targetOpacity = 0;
      s.leftVel = 0;
      s.rightVel = 0;
      applyIndicator();
      return;
    }

    s.targetOpacity = 0;
    ensureSpringTicker();
  }, [applyIndicator, ensureSpringTicker, stopSpringTicker]);

  const returnIndicatorToRest = useCallback(() => {
    const restLabel =
      hoveredLabelRef.current ??
      (openDropdownRef.current
        ? DROPDOWN_LABELS[openDropdownRef.current]
        : null) ??
      activeLabelRef.current;

    if (restLabel) {
      moveIndicatorTo(restLabel);
    } else {
      hideIndicator();
    }
  }, [hideIndicator, moveIndicatorTo]);

  const syncIndicatorFallback = useCallback(() => {
    const restLabel =
      hoveredLabelRef.current ??
      (openDropdownRef.current
        ? DROPDOWN_LABELS[openDropdownRef.current]
        : null) ??
      activeLabelRef.current;

    if (restLabel) {
      snapIndicatorTo(restLabel, 1);
      return;
    }
    hideIndicator();
  }, [hideIndicator, snapIndicatorTo]);

  useEffect(() => {
    if (!hasInitializedActiveRef.current) {
      hasInitializedActiveRef.current = true;
      if (activeLabel) {
        snapIndicatorTo(activeLabel, 1);
      }
      return;
    }

    if (hoveredLabelRef.current || openDropdownRef.current) {
      return;
    }

    if (activeLabel) {
      moveIndicatorTo(activeLabel);
    } else {
      hideIndicator();
    }
  }, [activeLabel, hideIndicator, moveIndicatorTo, snapIndicatorTo]);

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
        openDropdownRef.current = null;
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setMobileOpenDropdown(null);
        if (previousDropdown) {
          triggerRefs.current[previousDropdown]?.focus();
        } else if (!hoveredLabelRef.current) {
          returnIndicatorToRest();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        clearCloseTimer();
        openDropdownRef.current = null;
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setMobileOpenDropdown(null);
        hoveredLabelRef.current = null;
        returnIndicatorToRest();
      }
    };

    const onResize = () => {
      syncIndicatorFallback();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" && listRef.current
        ? new ResizeObserver(() => {
            if (
              hoveredLabelRef.current ||
              openDropdownRef.current ||
              activeLabelRef.current
            ) {
              syncIndicatorFallback();
            }
          })
        : null;

    if (resizeObserver && listRef.current) {
      resizeObserver.observe(listRef.current);
    }

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      clearCloseTimer();
      stopSpringTicker();
      resizeObserver?.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [
    clearCloseTimer,
    returnIndicatorToRest,
    stopSpringTicker,
    syncIndicatorFallback,
  ]);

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
      if (next) {
        moveIndicatorTo(DROPDOWN_LABELS[next]);
      } else if (!hoveredLabelRef.current) {
        returnIndicatorToRest();
      }
    }, 140);
  };

  const closeDesktopDropdown = () => {
    clearCloseTimer();
    openDropdownRef.current = null;
    setOpenDropdown(null);
    if (!hoveredLabelRef.current) {
      returnIndicatorToRest();
    }
  };

  const handleListMouseLeave = () => {
    hoveredLabelRef.current = null;
    if (openDropdownRef.current) {
      moveIndicatorTo(DROPDOWN_LABELS[openDropdownRef.current]);
    } else {
      returnIndicatorToRest();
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
    if (openDropdownRef.current === key) {
      openDropdownRef.current = null;
      setOpenDropdown(null);
    }
    if (
      !hoveredLabelRef.current &&
      (!nextFocused || !listRef.current?.contains(nextFocused))
    ) {
      returnIndicatorToRest();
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
    e: ReactKeyboardEvent<HTMLElement>,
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
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none",
        isScrolled || mobileMenuOpen
          ? "border-b border-emerald-500/15 bg-[#050706]/70 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.36)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-20 sm:px-8 lg:px-12 xl:px-16"
      >
        {/* Left: CloverScale Logo */}
        <Link
          href="/"
          aria-label="CloverScale Home"
          onClick={() => setActiveHash("")}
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

        {/* Center: Standalone rounded-full dark-green glass pill */}
        <ul
          ref={listRef}
          onMouseLeave={handleListMouseLeave}
          className={cn(
            "relative hidden items-center gap-1.5 rounded-full px-3 py-1.5 transition-all duration-300 motion-reduce:transition-none lg:flex",
            isScrolled
              ? "border border-emerald-400/25 bg-[#071C13]/90 shadow-[0_10px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border border-emerald-400/18 bg-[#071C13]/72 shadow-[0_8px_28px_rgba(0,0,0,0.32)] backdrop-blur-xl",
          )}
        >
          {/* Single shared Codeforces-inspired GSAP elastic active & hover pill */}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              width: 0,
              transform: "translate3d(0, 0, 0)",
              transformOrigin: "center",
            }}
            className="pointer-events-none absolute inset-y-1.5 left-0 z-0 rounded-full bg-emerald-400/15 ring-1 ring-emerald-400/25 will-change-[transform,width,opacity]"
          />

          {NAV_LINKS.map((item) => {
            const isActive = activeLabel === item.label;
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
                  onClick={(e) => {
                    const anchor = (e.target as HTMLElement | null)?.closest("a");
                    const href = anchor?.getAttribute("href");
                    if (href && (href.startsWith("/#") || href.startsWith("#"))) {
                      const hashIndex = href.indexOf("#");
                      setActiveHash(href.slice(hashIndex));
                    }
                  }}
                >
                  <Link
                    ref={(el) => {
                      triggerRefs.current[dropdownKey] = el;
                    }}
                    href={item.href}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    aria-current={isActive ? "page" : undefined}
                    onFocus={() => moveIndicatorTo(item.label)}
                    onClick={() => {
                      closeDesktopDropdown();
                      setActiveHash("");
                    }}
                    onKeyDown={(e) => handleTriggerKeyDown(dropdownKey, e)}
                    className={cn(
                      "group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-normal tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none",
                      isOpen || isActive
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
                  </Link>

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
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    const hashIndex = item.href.indexOf("#");
                    setActiveHash(hashIndex >= 0 ? item.href.slice(hashIndex) : "");
                  }}
                  onFocus={() => moveIndicatorTo(item.label)}
                  onBlur={(e) => {
                    const next = e.relatedTarget as Node | null;
                    if (!next || !listRef.current?.contains(next)) {
                      returnIndicatorToRest();
                    }
                  }}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-normal tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none",
                    isActive
                      ? "text-white"
                      : "text-white/80 hover:text-white",
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Role-aware Account Icon & Mobile Toggle */}
        <div className="flex items-center gap-2">
          {(() => {
            const role = session?.user?.role;
            const accountHref =
              sessionStatus === "authenticated"
                ? role === "super_admin"
                  ? "/admin"
                  : role === "team_member"
                    ? "/team"
                    : "/dashboard"
                : sessionStatus === "loading"
                  ? "/account"
                  : "/login";

            const accountLabel =
              sessionStatus === "authenticated"
                ? "Open Workspace"
                : sessionStatus === "loading"
                  ? "Checking session"
                  : "Sign in";

            return (
              <Link
                href={accountHref}
                aria-label={accountLabel}
                title={accountLabel}
                className={cn(
                  "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-emerald-400/25 bg-[#071C13]/75 text-white/90 backdrop-blur-xl transition-colors duration-200 hover:bg-[#0B2A1C] hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none sm:h-11 sm:w-11",
                  sessionStatus === "loading" && "animate-pulse",
                )}
              >
                {sessionStatus === "authenticated" && session?.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "Account"}
                    width={44}
                    height={44}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
                )}
                {sessionStatus === "authenticated" && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#071C13]"
                  />
                )}
              </Link>
            );
          })()}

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
            className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/20 bg-[#071C13]/80 text-white transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 motion-reduce:transition-none lg:hidden"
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
          "mx-auto mt-1 max-w-7xl overflow-hidden rounded-2xl border border-emerald-400/18 bg-[#07140e]/95 backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none sm:mx-6 lg:hidden",
          mobileMenuOpen
            ? "visible mx-4 mb-3 max-h-[80vh] opacity-100 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
            : "invisible pointer-events-none mx-4 max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="space-y-1 p-4">
          {NAV_LINKS.map((item) => {
            const isActive = activeLabel === item.label;
            const dropdownKey = item.dropdown;

            if (dropdownKey) {
              const isOpen = mobileOpenDropdown === dropdownKey;
              return (
                <div
                  key={item.label}
                  onClick={(e) => {
                    const anchor = (e.target as HTMLElement | null)?.closest("a");
                    const href = anchor?.getAttribute("href");
                    if (href && (href.startsWith("/#") || href.startsWith("#"))) {
                      const hashIndex = href.indexOf("#");
                      setActiveHash(href.slice(hashIndex));
                    }
                  }}
                >
                  {dropdownKey === "contact" || dropdownKey === "services" ? (
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => {
                        setActiveHash("");
                        setMobileOpenDropdown(null);
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                        isActive
                          ? "bg-white/[0.12] text-white"
                          : "text-white/90 hover:bg-white/10",
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => {
                            setActiveHash("");
                            setMobileOpenDropdown(null);
                            setMobileMenuOpen(false);
                          }}
                          className={cn(
                            "flex-1 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                            isActive
                              ? "bg-white/[0.12] text-white"
                              : "text-white/90 hover:bg-white/10",
                          )}
                        >
                          <span>{item.label}</span>
                        </Link>
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} menu`}
                          aria-expanded={isOpen}
                          onClick={() =>
                            setMobileOpenDropdown((prev) =>
                              prev === dropdownKey ? null : dropdownKey,
                            )
                          }
                          className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                        >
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
                      </div>
                      {renderMobileDropdown(dropdownKey)}
                    </>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  const hashIndex = item.href.indexOf("#");
                  setActiveHash(hashIndex >= 0 ? item.href.slice(hashIndex) : "");
                  setMobileOpenDropdown(null);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                  isActive
                    ? "bg-white/[0.12] text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
