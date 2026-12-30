import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { BRAND } from "@/lib/brand";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "Who We Are — VIP786 Guide Desk",
  "How the VIP786 desk records the live app, writes download and cashier guides, and updates pages for readers in Pakistan. Adults 18+ only.",
  "/who-we-are"
);

export default function WhoWeArePage() {
  return (
    <LegalPage
      title="Who We Are"
      description={`The notes behind ${BRAND.domain}.`}
    >
      <p>
        VIP786 is a small guide desk for one brand: VIP786 Game. We open the
        Android client, capture register, login, deposit, withdraw, promo, and
        support screens, and write the steps in the order a new user meets
        them.
      </p>
      <h2 className="text-xl font-semibold text-foreground">How a guide is made</h2>
      <p>
        We start from a real search — VIP786 APK, VIP786 login, deposit, or
        withdraw. Then we match the live UI. If a payment screen is the only
        way forward, that fact stays on the page. Ranking articles that skip
        the cashier do not override a screenshot.
      </p>
      <h2 className="text-xl font-semibold text-foreground">Independence</h2>
      <p>
        Download buttons use the referral path supplied for this site. We still
        write risk notes, 18+ lines, and “no guaranteed earnings” language.
        Silent cloaking is not how this desk works.
      </p>
      <p>
        If a step is wrong, email{" "}
        <a href={`mailto:${BRAND.email}`} className="text-accent-bright hover:underline">
          {BRAND.email}
        </a>{" "}
        with the URL and a screenshot.
      </p>
    </LegalPage>
  );
}
