"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { LEGAL_LINKS } from "@/data/navigation";
import { gsap, useGSAP } from "@/lib/gsap";

interface LoginViewProps {
  authConfigured: boolean;
  errorParam?: string;
}

/**
 * Minimalist dark-emerald Google OAuth login card with refined GSAP entrance.
 */
export function LoginView({ authConfigured, errorParam }: LoginViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);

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

      const items = container.querySelectorAll<HTMLElement>("[data-login-in]");
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
        },
      );
    },
    { scope: containerRef },
  );

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signIn("google", { callbackUrl: "/account" });
    } catch {
      setLoading(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative z-10 mx-auto w-full max-w-md px-6"
    >
      <div className="rounded-3xl border border-emerald-400/20 bg-[#07140E]/80 p-8 text-center shadow-[0_28px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-10">
        <div
          data-login-in
          className="mx-auto inline-flex items-center justify-center rounded-2xl bg-white/95 px-3.5 py-1.5 shadow-sm ring-1 ring-black/5"
        >
          <Image
            src="/images/brand/logo-transparent.png"
            alt="CloverScale"
            width={1248}
            height={832}
            priority
            className="h-9 w-auto object-contain"
          />
        </div>

        <h1
          data-login-in
          className="mt-7 text-2xl font-normal tracking-[-0.02em] text-white sm:text-[1.75rem]"
        >
          Welcome to CloverScale.
        </h1>

        <p
          data-login-in
          className="mt-2.5 text-[13px] leading-relaxed text-[#9fb3a7]"
        >
          Your workspace for everything we&apos;re building together.
        </p>

        {errorParam && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200"
          >
            Authentication could not be completed. Please try again.
          </div>
        )}

        {!authConfigured && (
          <div
            role="status"
            className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-xs leading-relaxed text-[#b2c4b9]"
          >
            Google OAuth credentials (<code>AUTH_GOOGLE_ID</code>,{" "}
            <code>AUTH_GOOGLE_SECRET</code>, <code>AUTH_SECRET</code>) are
            pending environment configuration.
          </div>
        )}

        <div data-login-in className="mt-7">
          <button
            type="button"
            disabled={loading || !authConfigured}
            onClick={handleGoogleSignIn}
            className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/15 bg-white px-5 py-3 text-[13px] font-medium text-[#0A1610] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>{loading ? "Redirecting..." : "Continue with Google"}</span>
          </button>
        </div>

        <p
          data-login-in
          className="mt-6 text-[11px] leading-relaxed text-[#789184]"
        >
          By continuing, you agree to our{" "}
          <Link
            href={LEGAL_LINKS[1].href}
            className="text-[#c7d4cc] underline decoration-white/20 underline-offset-4 transition-colors hover:text-emerald-300"
          >
            Terms &amp; Conditions
          </Link>{" "}
          and{" "}
          <Link
            href={LEGAL_LINKS[0].href}
            className="text-[#c7d4cc] underline decoration-white/20 underline-offset-4 transition-colors hover:text-emerald-300"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
