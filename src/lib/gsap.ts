"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({
    ease: "power3.out",
    duration: 0.8,
  });
  isRegistered = true;
}

ensureGsapRegistered();

export const GSAP_EASE = {
  out: "power3.out",
  inOut: "power3.inOut",
  expoOut: "expo.out",
} as const;

/**
 * Creates a standard ScrollTrigger reveal tween for a target element or selector.
 */
export function animateFadeUp(
  target: gsap.TweenTarget,
  options?: {
    y?: number;
    duration?: number;
    delay?: number;
    stagger?: number;
    trigger?: gsap.DOMTarget;
    start?: string;
  },
): gsap.core.Tween {
  ensureGsapRegistered();

  const {
    y = 32,
    duration = 0.8,
    delay = 0,
    stagger = 0.08,
    trigger,
    start = "top 85%",
  } = options ?? {};

  return gsap.fromTo(
    target,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: GSAP_EASE.out,
      ...(trigger
        ? {
            scrollTrigger: {
              trigger,
              start,
              once: true,
            },
          }
        : {}),
    },
  );
}

export { gsap, ScrollTrigger, useGSAP };
