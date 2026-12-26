import Link from "next/link";
import { Mail } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/icons/SocialIcons";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LEGAL_LINKS,
  NAV_LINKS,
  PLACEHOLDER_EMAIL,
  SERVICES_LIST,
} from "@/data/navigation";
import { FooterLogo3D } from "./FooterLogo3D";
import { FooterSpotlight } from "./FooterSpotlight";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: INSTAGRAM_URL,
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: FACEBOOK_URL,
    icon: FacebookIcon,
  },
  {
    label: "LinkedIn",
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
            <FooterLogo3D />

            <p className="mt-5 max-w-xs text-[13px] font-normal leading-relaxed text-[#9fb3a7]">
              Building digital experiences and growth strategies that move
              brands forward.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div data-footer-reveal className="lg:col-span-2">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13px] font-normal text-[#c7d4cc] transition-colors duration-200 hover:text-emerald-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div data-footer-reveal className="lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
              Our Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_LIST.map((service) => (
                <li key={service.title}>
                  <Link
                    href={service.href}
                    className="text-[13px] font-normal text-[#c7d4cc] transition-colors duration-200 hover:text-emerald-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Connect With Us */}
          <div data-footer-reveal className="lg:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
              Connect With Us
            </h2>

            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;

                if (!("href" in social) || !social.href) {
                  return (
                    <span
                      key={social.label}
                      role="img"
                      aria-label={`${social.label} (coming soon)`}
                      title={`${social.label} (coming soon)`}
                      className="flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#d9e4dd]/70"
                    >
                      <Icon />
                    </span>
                  );
                }

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#d9e4dd] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                  >
                    <Icon />
                  </a>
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
