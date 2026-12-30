import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { BRAND } from "@/lib/brand";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "About VIP786 — Game Guide for Pakistan",
  "VIP786.pro publishes the VIP786 Game APK guide for Pakistan: download, register, login, JazzCash deposit, and withdraw notes for adults 18+.",
  "/about-us"
);

export default function AboutUsPage() {
  return (
    <LegalPage
      title="About VIP786"
      description="What this brand site covers and where the line is drawn."
    >
      <p>
        <strong>VIP786</strong> on {BRAND.domain} is a guide site for the VIP786
        Game Android app. Readers arrive looking for a download, a register
        form, or a JazzCash cashier. They should leave with the live screens,
        the install path, and enough risk notes to decide without being rushed.
      </p>
      <h2 className="text-xl font-semibold text-foreground">What this site does</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Publish VIP786 APK download, register, login, deposit, and withdraw pages</li>
        <li>Record what the red lobby and cashier show on the captured screens</li>
        <li>Flag 18+ play, OTP risk, and reused payment QR codes</li>
        <li>Refresh a page when the app flow changes</li>
      </ul>
      <h2 className="text-xl font-semibold text-foreground">What this site does not do</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>We do not operate the VIP786 game wallet or hold player funds</li>
        <li>We do not promise income, bonuses, or sure-win results</li>
        <li>We do not recover game accounts or reverse JazzCash transfers</li>
      </ul>
      <p>
        Editorial notes live on{" "}
        <a href="/who-we-are" className="text-accent-bright hover:underline">
          Who We Are
        </a>
        . Corrections go to{" "}
        <a href="/contact-us" className="text-accent-bright hover:underline">
          Contact
        </a>
        .
      </p>
    </LegalPage>
  );
}
