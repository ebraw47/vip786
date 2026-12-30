import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import MobileNav from "@/components/MobileNav";
import { APP } from "@/lib/app";
import { getSiteName } from "@/lib/seo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/download-vip786", label: "Download" },
  { href: "/vip786-register", label: "Register" },
  { href: "/vip786-login", label: "Login" },
  { href: "/deposit-money-in-vip786", label: "Deposit" },
  { href: "/withdraw-money-from-vip786", label: "Withdraw" },
  { href: "/blog", label: "Guides" },
];

export default function Header() {
  return (
    <header className="site-header-bg sticky top-0 z-50">
      <div className="mx-auto flex h-[3.35rem] max-w-6xl items-center justify-between gap-3 px-4 md:h-[4.5rem] md:px-6">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center"
          aria-label={getSiteName()}
        >
          <BrandLogo
            priority
            className="h-8 w-auto max-w-[min(58vw,220px)] object-contain object-left md:h-12 md:max-w-[280px]"
          />
        </Link>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:gap-4">
          <nav className="hidden items-center gap-4 text-sm font-medium text-body xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-accent-bright"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href={APP.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-download-classy hidden rounded-lg px-3 py-2 text-xs font-bold sm:inline-flex"
          >
            Download APK
          </a>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
