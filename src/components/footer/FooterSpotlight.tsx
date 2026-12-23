"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { gsap, ScrollTrigger, ensureGsapRegistered, useGSAP } from "@/lib/gsap";

interface FooterSpotlightProps {
  children: ReactNode;
}

/**
 * Interactive emerald-green radial spotlight and gentle ScrollTrigger reveal
 * for the dark CloverScale footer.
 */
export function FooterSpotlight({ children }: FooterSpotlightProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      ensureGsapRegistered();
      const targets = container.querySelectorAll("[data-footer-reveal]");
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
          },
        },
      );

      return () => {
        ScrollTrigger.getAll().forEach((t) => {
          if (t.trigger === container) t.kill();
        });
      };
    },
    { scope: containerRef },
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const isReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (isReducedMotion || isTouchDevice) {
      return;
    }

    let targetX = el.clientWidth * 0.5;
    let targetY = el.clientHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let targetOpacity = 0;
    let currentOpacity = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      currentOpacity += (targetOpacity - currentOpacity) * 0.1;

      el.style.setProperty("--spotlight-x", `${currentX.toFixed(1)}px`);
      el.style.setProperty("--spotlight-y", `${currentY.toFixed(1)}px`);
      el.style.setProperty("--spotlight-opacity", currentOpacity.toFixed(3));

      const settled =
        Math.abs(targetX - currentX) < 0.25 &&
        Math.abs(targetY - currentY) < 0.25 &&
        Math.abs(targetOpacity - currentOpacity) < 0.005;

      if (!settled && active) {
        rafId = requestAnimationFrame(tick);
      } else if (!active && currentOpacity < 0.01) {
        el.style.setProperty("--spotlight-opacity", "0");
        rafId = 0;
      } else if (active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      targetOpacity = 1;
      active = true;
      startLoop();
    };

    const onPointerLeave = () => {
      targetOpacity = 0;
      active = false;
      startLoop();
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <footer
      ref={containerRef}
      className="relative overflow-hidden border-t border-white/10 text-[#f3f6f4]"
      style={{
        background:
          "linear-gradient(160deg, #050706 0%, #071C13 52%, #0B2A1C 85%, #103B27 100%)",
      }}
    >
      {/* Subtle static ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 59, 39, 0.7) 0%, rgba(7, 28, 19, 0.2) 55%, transparent 75%)",
        }}
      />

      {/* Interactive pointer-following soft radial emerald spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background:
            "radial-gradient(520px circle at var(--spotlight-x, 50%) var(--spotlight-y, 40%), rgba(34, 197, 94, 0.14) 0%, rgba(16, 59, 39, 0.22) 32%, transparent 72%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </footer>
  );
}
