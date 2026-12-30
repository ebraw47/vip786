import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { BRAND } from "@/lib/brand";
import { getSiteName } from "@/lib/seo";
import DownloadButtons from "@/components/landing/DownloadButtons";
import { GUIDE_LINKS, HOWTO_LINKS } from "@/lib/app";

const legal = [
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/dmca", label: "DMCA" },
  { href: "/responsible-gaming", label: "Responsible Gaming" },
];

export default function LandingFooter() {
  const year = new Date().getFullYear();
  const siteName = getSiteName();

  return (
    <footer className="border-t border-border bg-background-bottom">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center" aria-label={siteName}>
              <BrandLogo className="h-12 w-auto max-w-[240px] object-contain object-left" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              VIP786 Game APK guide for Pakistan — download, register, login,
              JazzCash / EasyPaisa deposit, and withdraw steps on {BRAND.domain}.
              Adults 18+ only.
            </p>
            <p className="mt-3 text-sm text-muted">
              <a
                href={`mailto:${BRAND.email}`}
                className="text-accent-bright hover:text-white"
              >
                {BRAND.email}
              </a>
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              How-to pages
            </p>
            <ul className="space-y-2 text-sm">
              {HOWTO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-body hover:text-accent-bright">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Guides
            </p>
            <ul className="space-y-2 text-sm">
              {GUIDE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-body hover:text-accent-bright">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <DownloadButtons layout="compact" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {year} {siteName}. All rights reserved. · 18+ · Not a wallet or game operator
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
