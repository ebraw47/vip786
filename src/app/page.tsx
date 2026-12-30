import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LandingHeader from "@/components/landing/LandingHeader";
import LandingFooter from "@/components/landing/LandingFooter";
import LandingFaq from "@/components/landing/LandingFaq";
import DownloadButtons from "@/components/landing/DownloadButtons";
import HeroFillPanel from "@/components/landing/HeroFillPanel";
import ScreenshotSlider from "@/components/ScreenshotSlider";
import FadeIn from "@/components/motion/FadeIn";
import { APP, GUIDE_LINKS, HOWTO_LINKS } from "@/lib/app";
import { BRAND } from "@/lib/brand";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "VIP786 APK Download Pakistan 2026 | Official Guide",
  "Download VIP786 Game APK for Android in Pakistan. Red lobby, JazzCash and EasyPaisa deposits, USDT crypto, register and withdraw steps. Adults 18+ only.",
  "/"
);

const facts = [
  { label: "App Name", value: "VIP786 Game" },
  { label: "Category", value: "Slots, Aviator, Cards, Lottery" },
  { label: "Size", value: APP.size },
  { label: "Version", value: APP.version },
  { label: "Requires", value: APP.requires },
  { label: "Payments", value: "JazzCash, EasyPaisa, USDT" },
  { label: "Min deposit", value: APP.minDeposit },
  { label: "Price", value: "Free to install" },
];

const shots = [
  {
    src: "/images/posts/vip786/home.webp",
    alt: "VIP786 Game home lobby with red theme and Aviator tiles",
    caption: "Home lobby",
  },
  {
    src: "/images/posts/vip786/login.webp",
    alt: "VIP786 login screen with +92 phone and cream Login button",
    caption: "Login",
  },
  {
    src: "/images/posts/vip786/register.webp",
    alt: "VIP786 register form with referral field and 18 plus agreement",
    caption: "Register",
  },
  {
    src: "/images/posts/vip786/deposit-online.webp",
    alt: "VIP786 online deposit JazzCash and EasyPaisa Rs 100 to 50000",
    caption: "Online deposit",
  },
  {
    src: "/images/posts/vip786/withdrawal.webp",
    alt: "VIP786 request withdrawal with normal cash-out and withdraw to deposit",
    caption: "Withdraw",
  },
  {
    src: "/images/posts/vip786/support.webp",
    alt: "VIP786 Message Center with 24/7 customer service",
    caption: "Support",
  },
];

export default function HomePage() {
  return (
    <div className="site-page-bg flex min-h-full flex-1 flex-col">
      <LandingHeader />

      <main className="flex-1">
        <section className="mobile-first-hero relative isolate overflow-hidden px-4 pt-3 pb-4 md:hidden">
          <div className="mobile-first-hero__stack mx-auto flex w-full max-w-lg flex-col gap-3">
            <div className="flex items-center gap-3">
              <h1 className="flex-1 text-left font-display text-[1.45rem] font-extrabold leading-[1.08] tracking-tight text-white">
                <span className="hero-apk-line block">
                  <span className="text-accent-bright">VIP786</span> APK
                </span>
                <span className="block">Download</span>
                <span className="block">Pakistan 2026</span>
              </h1>
              <Image
                src="/images/brand/vip786-logo.webp"
                alt="VIP786 Game logo with gold crown and VIP786.PRO banner"
                width={220}
                height={220}
                priority
                sizes="108px"
                className="mobile-first-hero__logo h-auto w-[34%] max-w-[108px] shrink-0 rounded-2xl object-contain"
              />
            </div>
            <HeroFillPanel />
          </div>
        </section>

        <section className="relative isolate hidden overflow-hidden pt-32 md:block">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(240,193,75,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-background-top via-background to-background-bottom" />
          </div>

          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-14 sm:px-6 md:grid-cols-2 md:pb-20">
            <div className="text-center md:text-left">
              <p className="font-display text-[2.05rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
                VIP786 APK Download Pakistan 2026
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                VIP786 Game guide for Android in Pakistan: red lobby, +92
                register, JazzCash and EasyPaisa deposit, USDT crypto, and
                withdraw steps. Adults 18+ only.
              </p>
              <div className="mx-auto mt-6 w-full max-w-sm md:mx-0" id="download">
                <DownloadButtons />
              </div>
              <p className="mt-3 text-sm text-white/70">
                About {APP.size} · {APP.requires} · Free to install
              </p>
            </div>

            <div className="mx-auto w-full max-w-[280px] md:max-w-[420px]">
              <Image
                src="/images/brand/vip786-logo-hero.webp"
                alt="VIP786 Game logo with gold crown and VIP786.PRO banner"
                width={900}
                height={900}
                priority
                sizes="(max-width: 768px) 280px, 420px"
                className="h-auto w-full rounded-[1.6rem] object-contain shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </section>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <p className="section-label">Additional Info</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              VIP786 Game at a glance
            </h2>
            <p className="mt-3 max-w-3xl text-body">
              Ranking Pakistan pages list VIP786 Game Download with mixed
              version labels. Two current cards cluster around {APP.size}. Live
              screenshots on this site decide wallet names, deposit range, and
              withdraw rules.
            </p>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border bg-surface/80 px-4 py-4"
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-bright">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white">
              What is VIP786 Game?
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 text-body leading-relaxed">
              <p>
                <strong className="text-white">VIP786</strong> (also searched as
                VIP786 Game, VIP 786, and vip786 apk) is a mobile casino-style
                lobby built for Android users in Pakistan. The captured home
                screen is deep red, with a gold Download now strip, cream
                account buttons after you open Register / Login, and bottom tabs
                for Home, Promo, Invite, Deposit, and Profile.
              </p>
              <p>
                People searching <strong className="text-white">VIP786 Game Download</strong>{" "}
                usually want four things ranking pages skip: a clean APK path,
                the real +92 register form, the live JazzCash / EasyPaisa
                cashier, and a withdraw screen that shows the actual minimum.
                This homepage records those screens from the current app, then
                sends you to dedicated how-to pages if you need the full steps.
              </p>
              <p>
                Hot shelves in the captured session showed SPRIBE and WG
                Aviator tiles, plus lottery creatives. Blockchain, 777 Slot, and
                Cards sit beside Hot. Treat every Rs banner as marketing until
                Promo lists wagering. Wins are never guaranteed.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white">
              Why players open VIP786 APK
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Red lobby, cream CTAs",
                  body: "Login and Register use a cream / gold button on a red card — the same accent this website uses for Download VIP786 APK.",
                },
                {
                  title: "+92 phone account",
                  body: "Register and login support phone number only. Password or code, optional referral paste, and an 18+ User Agreement tick.",
                },
                {
                  title: "JazzCash and EasyPaisa",
                  body: "Online deposit shows Scan with EASYPAISA, Scan with JAZZCASH, plus wallet tiles. Amount field: Min 100 ~ Max 50,000.",
                },
                {
                  title: "USDT crypto tab",
                  body: "Crypto is tagged +7%. Captured methods: USDT-TRC20 from 2 USDT and USDT-ERC20 from 20 USDT, with a live exchange rate.",
                },
                {
                  title: "Named withdraw rails",
                  body: "Receiving account lists JazzCash and Easypaisa, cap 0/10. Request withdrawal offers Normal withdrawal or Withdraw to deposit tagged +8%.",
                },
                {
                  title: "In-app support desk",
                  body: "Message Center lists 24/7 Online Services plus Telegram Official and WhatsApp Official. Use those channels for OTP or cash-out issues.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-border bg-surface/70 p-5"
                >
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white">
              VIP786 screenshots
            </h2>
            <p className="mt-3 max-w-2xl text-body">
              These shots come from the live VIP786 Game app. Competitor pages
              often describe JazzCash without showing the cashier — these
              screens close that gap.
            </p>
            <ScreenshotSlider shots={shots} label="VIP786 Game screenshots" />
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">
                How to download VIP786 APK
              </h2>
              <ol className="mt-5 list-decimal space-y-3 pl-5 text-body">
                <li>Tap <strong className="text-white">Download VIP786 APK</strong> on this page.</li>
                <li>Allow Install unknown apps only for that browser.</li>
                <li>Open the file in Downloads and tap Install.</li>
                <li>Launch VIP786, then register with your +92 number.</li>
                <li>Turn the unknown-apps toggle off again.</li>
              </ol>
              <Link
                href="/download-vip786"
                className="mt-5 inline-block text-sm font-semibold text-accent-bright hover:text-white"
              >
                Full VIP786 download guide →
              </Link>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-white">
                Register, login, deposit, withdraw
              </h2>
              <ul className="mt-5 space-y-3 text-body">
                <li>
                  <Link href="/vip786-register" className="font-semibold text-accent-bright hover:text-white">
                    VIP786 Register
                  </Link>
                  {" "}— +92 phone, password or code, referral paste, 18+ tick.
                </li>
                <li>
                  <Link href="/vip786-login" className="font-semibold text-accent-bright hover:text-white">
                    VIP786 Login
                  </Link>
                  {" "}— same phone field, Forgot Password, Google quick login icon.
                </li>
                <li>
                  <Link href="/deposit-money-in-vip786" className="font-semibold text-accent-bright hover:text-white">
                    Deposit money in VIP786
                  </Link>
                  {" "}— JazzCash, EasyPaisa, and USDT with the live min / max.
                </li>
                <li>
                  <Link href="/withdraw-money-from-vip786" className="font-semibold text-accent-bright hover:text-white">
                    Withdraw from VIP786
                  </Link>
                  {" "}— bind a wallet in your own name, then cash out from Rs 200.
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white">
              VIP786 pros, cons, and common problems
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-3xl border border-border bg-surface/70 p-5">
                <h3 className="font-display text-lg font-semibold text-white">
                  What works well
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-body">
                  <li>Small Android package listed around {APP.size}.</li>
                  <li>Phone register and login with +92, password or code.</li>
                  <li>JazzCash, EasyPaisa, and USDT cashiers on the live screens.</li>
                  <li>Named withdraw wallets and an in-app Message Center.</li>
                </ul>
              </article>
              <article className="rounded-3xl border border-border bg-surface/70 p-5">
                <h3 className="font-display text-lg font-semibold text-white">
                  Limits to keep in mind
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-body">
                  <li>Google Play does not list the APK, so sideloading is required.</li>
                  <li>Ranking pages disagree on version labels and file size.</li>
                  <li>Licence and ownership are not independently verified.</li>
                  <li>Real-money play can lose the full deposit. Wins are never guaranteed.</li>
                </ul>
              </article>
            </div>
            <div className="mt-6 rounded-3xl border border-border bg-surface/70 p-5">
              <h3 className="font-display text-lg font-semibold text-white">
                If download, login, or cash-out stalls
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-body">
                <li>
                  Parse error or App not installed: delete the file, keep about
                  100 MB free, and download again from this site.
                </li>
                <li>
                  Forgot the password: use Forgot Password on the login card —
                  see{" "}
                  <Link href="/vip786-login" className="font-semibold text-accent-bright hover:text-white">
                    VIP786 Login
                  </Link>
                  .
                </li>
                <li>
                  Deposit not credited: keep the TID and contact Message Center.
                  Do not pay a second personal JazzCash number.
                </li>
                <li>
                  iPhone: an Android APK does not install on iOS. Avoid unknown
                  configuration profiles.
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white">
              Bonuses, VIP rewards, and safety notes
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 text-body leading-relaxed">
              <p>
                Captured creatives include a download strip for Rs 666, invite
                copy from Rs 666 to Rs 10,000, Super VIP deposit copy, first
                deposit tiers starting at Rs 300, a bonus wheel, lucky draw, and
                VIP 0 → VIP 1 after deposit 300 and bet 800. None of those
                figures are guaranteed cash. Read the{" "}
                <Link href="/vip786-bonus-vip-rewards" className="text-accent-bright hover:text-white">
                  VIP786 bonus and VIP rewards guide
                </Link>{" "}
                before you deposit for a promo.
              </p>
              <p>
                A Platform Notice on deposit tells you to generate a fresh QR
                or account for each payment and never reuse old codes. If
                someone on WhatsApp asks you to pay a personal number to
                “unlock” a withdrawal, stop. Read{" "}
                <Link href="/is-vip786-safe-pakistan" className="text-accent-bright hover:text-white">
                  Is VIP786 safe in Pakistan?
                </Link>{" "}
                for the longer risk notes. Adults 18+ only.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {GUIDE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-border bg-surface/70 px-4 py-4 text-sm font-semibold text-white transition hover:border-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn as="section" className="border-t border-border py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white">
              VIP786 how-to pages
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {HOWTO_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-border bg-surface/70 px-4 py-4 text-center text-sm font-semibold text-white transition hover:border-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </FadeIn>

        <LandingFaq />

        <FadeIn as="section" className="border-t border-border py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Download VIP786 Game APK
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-body">
              Get the Android package from {BRAND.domain}, then register with
              +92 and confirm every cashier screen inside your own session.
              Adults 18+ only.
            </p>
            <div className="mx-auto mt-8 flex max-w-sm justify-center">
              <DownloadButtons />
            </div>
          </div>
        </FadeIn>
      </main>

      <LandingFooter />
    </div>
  );
}
