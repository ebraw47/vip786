import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import MobileNav from "@/components/MobileNav";
import { getSiteName } from "@/lib/seo";
import { APP } from "@/lib/app";

const links = [
  { href: "/download-vip786", label: "Download" },
  { href: "/vip786-register", label: "Register" },
  { href: "/vip786-login", label: "Login" },
  { href: "/deposit-money-in-vip786", label: "Deposit" },
  { href: "/withdraw-money-from-vip786", label: "Withdraw" },
  { href: "/blog", label: "Guides" },
];

export default function LandingHeader() {
  const siteName = getSiteName();

  return (
    <header className="site-header-bg sticky top-0 z-50 border-b border-border/70 md:absolute md:inset-x-0 md:top-0 md:border-b-0">
      <div className="mx-auto flex h-[3.35rem] max-w-6xl items-center justify-between gap-3 px-4 md:h-20 md:px-6">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center"
          aria-label={siteName}
        >
          <BrandLogo
            priority
            className="h-8 w-auto max-w-[min(58vw,220px)] object-contain object-left md:h-14 md:max-w-[320px]"
          />
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium text-white/80 xl:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={APP.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-download-classy hidden rounded-full px-4 py-2 text-xs font-bold md:inline-flex md:text-sm"
          >
            Download
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
