import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import {
  LEGAL_LINKS,
  NAV_LINKS,
  PLACEHOLDER_EMAIL,
  SERVICES_LIST,
} from "@/data/navigation";
import { FooterSpotlight } from "./FooterSpotlight";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "/#instagram",
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "/#facebook",
    icon: FacebookIcon,
  },
  {
    label: "LinkedIn",
    href: "/#linkedin",
    icon: LinkedInIcon,
  },
] as const;

/**
 * Premium dark-green agency footer with 4 balanced columns,
 * interactive emerald spotlight, and legal bar.
 */
export function Footer() {
  return (
    <FooterSpotlight>
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-16 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand */}
          <div data-footer-reveal className="lg:col-span-4 lg:pr-6">
            <Link
              href="/"
              aria-label="CloverScale Home"
              className="inline-block overflow-hidden rounded-2xl bg-[#f6f6f6] p-2.5 shadow-sm ring-1 ring-white/15 transition-transform duration-200 hover:scale-[1.02]"
            >
              <Image
                src="/images/brand/logo.png"
                alt="CloverScale"
                width={1536}
                height={1024}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#9fb3a7]">
              Building digital experiences and growth strategies that move
              brands forward.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div data-footer-reveal className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/85">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#c7d4cc] transition-colors duration-200 hover:text-emerald-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div data-footer-reveal className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/85">
              Our Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_LIST.map((service) => (
                <li key={service.title}>
                  <Link
                    href={service.href}
                    className="text-sm text-[#c7d4cc] transition-colors duration-200 hover:text-emerald-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Connect With Us */}
          <div data-footer-reveal className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300/85">
              Connect With Us
            </h2>

            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={`${social.label} (placeholder link)`}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#d9e4dd] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-emerald-300"
                  >
                    <Icon />
                  </Link>
                );
              })}
            </div>

            <a
              href={`mailto:${PLACEHOLDER_EMAIL}`}
              aria-label={`Email ${PLACEHOLDER_EMAIL}`}
              className="group mt-5 inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#d9e4dd] transition-all duration-200 hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-emerald-400/85 transition-colors group-hover:text-emerald-300"
                aria-hidden="true"
              />
              <span className="truncate">{PLACEHOLDER_EMAIL}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          data-footer-reveal
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#8da195] sm:flex-row sm:items-center"
        >
          <p>© 2026 CloverScale. All rights reserved.</p>

          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors duration-200 hover:text-emerald-300"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </FooterSpotlight>
  );
}
