import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "Withdraw Money from VIP786 to JazzCash EasyPaisa",
  "Withdraw money from VIP786 to JazzCash or Easypaisa. Bind a receiving account, request cash-out from Rs 200, and set a withdrawal password. 18+.",
  "/withdraw-money-from-vip786"
);

export default function WithdrawVip786Page() {
  return (
    <GuidePage
      path="/withdraw-money-from-vip786"
      title="Withdraw Money from VIP786"
      description="Start with a small test cash-out."
      intro="VIP786 withdraw has two tabs: Request withdrawal and Receiving account. Bind JazzCash or Easypaisa in your own name first. The captured request screen showed Min 200, Max 5000000, a withdrawal password, and an optional Withdraw to deposit path tagged +8%."
      shots={[
        {
          src: "/images/posts/vip786/receiving-account.webp",
          alt: "VIP786 receiving account JazzCash and Easypaisa add wallet 0 of 10",
          caption: "Receiving account",
        },
        {
          src: "/images/posts/vip786/withdrawal.webp",
          alt: "VIP786 request withdrawal normal or withdraw to deposit plus 8 percent",
          caption: "Request withdrawal",
        },
      ]}
      faqs={[
        {
          q: "What is the minimum withdrawal on VIP786?",
          a: "The captured amount field showed Min 200, Max 5000000. Confirm the live form before you submit.",
        },
        {
          q: "Which wallets can receive a VIP786 withdrawal?",
          a: "Receiving account listed JazzCash and Easypaisa, with a 0/10 saved-account cap.",
        },
        {
          q: "What is Withdraw to deposit?",
          a: "It converts a cash-out into a new deposit and shows deposit bonus rewards, tagged +8% on the captured screen. It is optional.",
        },
      ]}
    >
      <h2>Bind a receiving account</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Open Withdraw and tap Receiving account.</li>
        <li>Tap Add beside JazzCash or Easypaisa.</li>
        <li>Enter a wallet registered in your own name.</li>
        <li>Save, then return to Request withdrawal.</li>
      </ol>
      <h2>Request a normal withdrawal</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Choose Normal withdrawal.</li>
        <li>Enter an amount from the live minimum (captured Min 200).</li>
        <li>Verify the withdrawal password.</li>
        <li>Submit and watch transaction history.</li>
        <li>Start with a small test cash-out.</li>
      </ol>
      <p>
        The captured screen also said there are no transaction fees for
        withdrawals and deposits. Confirm that line on the live form. Do not
        pay a “release fee” to a personal account.
      </p>
      <h2>If a VIP786 withdrawal is delayed</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Check that the receiving wallet name matches your account.</li>
        <li>Confirm bonus wagering is finished if you claimed a promo.</li>
        <li>Open Message Center support with the request ID.</li>
        <li>Ignore anyone who asks you to deposit again to unlock a payout.</li>
      </ul>
      <p>
        Deposit steps are on{" "}
        <Link href="/deposit-money-in-vip786">Deposit money in VIP786</Link>.
        Risk notes are on{" "}
        <Link href="/is-vip786-safe-pakistan">Is VIP786 safe in Pakistan?</Link>
      </p>
    </GuidePage>
  );
}
