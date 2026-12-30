import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "Deposit Money in VIP786 — JazzCash EasyPaisa USDT",
  "Deposit money in VIP786 with JazzCash, EasyPaisa, or USDT. Live cashier shows Rs 100–50,000 online deposit and crypto +7%. Adults 18+ only.",
  "/deposit-money-in-vip786"
);

export default function DepositVip786Page() {
  return (
    <GuidePage
      path="/deposit-money-in-vip786"
      title="Deposit Money in VIP786"
      description="Pay only the live order inside the app."
      intro="VIP786 deposit opens a red cashier with Online deposit and Crypto. Ranking pages often say JazzCash without showing the tiles. The captured Online deposit screen lists Scan with EASYPAISA, Scan with JAZZCASH, Easypaisa, and Jazzcash, with amount Min 100 ~ Max 50,000."
      shots={[
        {
          src: "/images/posts/vip786/deposit-online.webp",
          alt: "VIP786 online deposit JazzCash EasyPaisa channels Rs 100 to 50000",
          caption: "Online deposit",
        },
        {
          src: "/images/posts/vip786/deposit-crypto.webp",
          alt: "VIP786 crypto deposit USDT TRC20 ERC20 with plus 7 percent tag",
          caption: "Crypto USDT",
        },
        {
          src: "/images/posts/vip786/platform-notice.webp",
          alt: "VIP786 platform notice generate latest QR and no private transfers",
          caption: "Payment notice",
        },
      ]}
      faqs={[
        {
          q: "What is the minimum deposit on VIP786?",
          a: "The captured Online deposit field shows Min 100 ~ Max 50,000. Follow the live screen if the range changes.",
        },
        {
          q: "Does VIP786 support JazzCash and EasyPaisa?",
          a: "Yes on the captured Online deposit screen, including scan options and wallet tiles tagged 7%.",
        },
        {
          q: "Can I deposit USDT on VIP786?",
          a: "The Crypto tab lists USDT-TRC20 from 2 USDT and USDT-ERC20 from 20 USDT. Send only on the network you selected.",
        },
      ]}
    >
      <h2>How to deposit with JazzCash or EasyPaisa</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Log in and tap Deposit on the bottom bar or lobby.</li>
        <li>Stay on Online deposit.</li>
        <li>Choose Scan with JazzCash / EasyPaisa or the wallet tile.</li>
        <li>Pick a 100–50000 channel chip and enter the amount.</li>
        <li>Pay only the live order. Save the TID or screenshot.</li>
        <li>Wait for the Rs balance to update before you deposit again.</li>
      </ol>
      <h2>Crypto deposit on VIP786</h2>
      <p>
        The Crypto tab is tagged +7%. Captured methods were USDT-TRC20
        (2–10,000,000) and USDT-ERC20 (20–100,000), with a live exchange rate
        and USDT chips. Confirm the rate in your own session. A wrong network
        can lose the transfer.
      </p>
      <h2>Platform Notice before you pay</h2>
      <p>
        The deposit notice says: generate the latest QR / account before each
        payment, never reuse old codes, and do not send private transfers to
        historical receiving accounts. Loss from a reused QR sits with the
        user. If a WhatsApp agent sends a personal JazzCash number, stop.
      </p>
      <h2>First deposit rewards</h2>
      <p>
        A First Deposit Extra Reward sheet listed tiers from First Deposit ≥
        300 up through higher bands, with bonus ranges such as 18–50 on the
        first tier. Those numbers are promo copy. Read{" "}
        <Link href="/vip786-bonus-vip-rewards">VIP786 bonus and VIP rewards</Link>{" "}
        and only deposit money you can afford to lose.
      </p>
    </GuidePage>
  );
}
