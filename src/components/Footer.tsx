import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { BRAND } from "@/lib/brand";
import { GUIDE_LINKS, HOWTO_LINKS } from "@/lib/app";
import { getSiteName } from "@/lib/seo";

const company = [
  { href: "/about-us", label: "About Us" },
  { href: "/who-we-are", label: "Who We Are" },
  { href: "/contact-us", label: "Contact Us" },
];

const legal = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/dmca", label: "DMCA" },
  { href: "/responsible-gaming", label: "Responsible Gaming" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/80 bg-background/90 text-body">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center" aria-label={getSiteName()}>
              <BrandLogo className="h-11 w-auto max-w-[220px] object-contain object-left" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              VIP786 Game guides for Pakistan — APK download, register, login,
              JazzCash / EasyPaisa, and withdraw notes on {BRAND.domain}.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              How-to
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {HOWTO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent-bright transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Guides
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {GUIDE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent-bright transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="hover:text-accent-bright transition-colors">
                  All guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent-bright transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              {legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent-bright transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/80 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {year} {getSiteName()}. All rights reserved.
          </p>
          <p className="text-xs text-muted-dim">
            18+ for real-money play · Sideload at your own risk · Not a game operator
          </p>
        </div>
      </div>
    </footer>
  );
}
