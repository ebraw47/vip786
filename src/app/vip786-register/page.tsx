import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "VIP786 Register — Create Account with +92 Phone",
  "VIP786 register guide for Pakistan: +92 phone signup, password or code, referral paste, and 18+ agreement on the live red form. Adults 18+ only.",
  "/vip786-register"
);

export default function Vip786RegisterPage() {
  return (
    <GuidePage
      path="/vip786-register"
      title="VIP786 Register — Create Your Account"
      description="Use a phone number you own."
      intro="VIP786 Game registration is phone-only. The live form says Only support Phone number Register, with +92 already selected, password or code signup, a referral paste field, and an 18+ User Agreement tick."
      shots={[
        {
          src: "/images/posts/vip786/register.webp",
          alt: "VIP786 register screen with +92 phone referral code and 18 plus agreement",
          caption: "Register form",
        },
        {
          src: "/images/posts/vip786/registration-success.webp",
          alt: "VIP786 Registration Successful popup with deposit now button",
          caption: "Registration success",
        },
      ]}
      faqs={[
        {
          q: "Can I register VIP786 with email?",
          a: "The captured form supports phone number register only. Keep +92 and enter a Pakistani mobile number.",
        },
        {
          q: "Is a referral code required?",
          a: "No. The referral field is optional. Paste a code only if you have one from a real invite.",
        },
        {
          q: "What does the 18+ tick mean?",
          a: "You must confirm you are over 18 and have read the User Agreement before Register becomes valid.",
        },
      ]}
    >
      <h2>VIP786 registration steps</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Install the APK from <Link href="/download-vip786">Download VIP786</Link>.</li>
        <li>Open the app and tap Register on the red account card.</li>
        <li>Keep +92 and enter your own mobile number.</li>
        <li>Choose Password registration or Code register.</li>
        <li>Set a password and watch the Strength bar.</li>
        <li>Paste a referral code only if you have one.</li>
        <li>Tick the 18+ User Agreement, then tap the cream Register button.</li>
      </ol>
      <h2>What the live register screen shows</h2>
      <p>
        Above the form, invite copy reads “Invite a friend and you’ll earn Rs
        666 – Rs 10000”. That banner is marketing. The form itself asks only
        for phone, password, optional referral, and the age tick. Binding
        Registration and Customer Service sit under the cream button. A Google
        icon appears for Binding Registration.
      </p>
      <h2>After Registration Successful</h2>
      <p>
        The success popup offers Download APP and Deposit Now, plus first
        recharge reward copy up to 8888. Treat that figure as a promo headline.
        If you deposit, follow{" "}
        <Link href="/deposit-money-in-vip786">Deposit money in VIP786</Link> and
        generate a fresh payment QR inside the app.
      </p>
      <h2>Register safely</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Use a number you personally own.</li>
        <li>Never share OTP, password, or wallet PIN.</li>
        <li>Do not register if you are under 18.</li>
      </ul>
    </GuidePage>
  );
}
