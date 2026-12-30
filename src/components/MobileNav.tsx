"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { APP } from "@/lib/app";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/download-vip786", label: "Download VIP786" },
  { href: "/vip786-register", label: "Register" },
  { href: "/vip786-login", label: "Login" },
  { href: "/deposit-money-in-vip786", label: "Deposit" },
  { href: "/withdraw-money-from-vip786", label: "Withdraw" },
  { href: "/vip786", label: "VIP786 APK Guide" },
  { href: "/vip786-bonus-vip-rewards", label: "Bonus & VIP" },
  { href: "/is-vip786-safe-pakistan", label: "Is VIP786 Safe?" },
  { href: "/blog", label: "All guides" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("mobile-menu-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("mobile-menu-open");
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-10 w-10 items-center justify-center rounded-md text-accent-bright transition hover:text-white"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 top-[3.35rem] z-40 bg-background/80 md:top-[4.5rem]"
              onClick={() => setOpen(false)}
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.nav
              className="site-header-bg fixed bottom-0 left-0 right-0 top-[3.35rem] z-50 overflow-y-auto px-5 py-4 shadow-xl md:top-[4.5rem]"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="space-y-1 pb-28">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 text-base font-medium text-body transition hover:bg-surface hover:text-accent-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={APP.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-download-classy mt-3 block rounded-lg px-3 py-3 text-center text-base font-bold"
                    onClick={() => setOpen(false)}
                  >
                    Download VIP786 APK
                  </a>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
