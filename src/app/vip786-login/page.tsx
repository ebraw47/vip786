import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "VIP786 Login — Sign In with Phone and Password",
  "VIP786 login guide: +92 phone login, password or code, Remember password, Forgot Password, and Customer Service on the live red form. Adults 18+.",
  "/vip786-login"
);

export default function Vip786LoginPage() {
  return (
    <GuidePage
      path="/vip786-login"
      title="VIP786 Login — Access Your Account"
      description="Recover access only through Forgot Password."
      intro="VIP786 login uses the same red account card as register. The live screen says Only support Phone number Login, with Password Login or Code login, a cream Login button, Customer Service, and Forgot Password."
      shots={[
        {
          src: "/images/posts/vip786/login.webp",
          alt: "VIP786 login screen with +92 phone password login and Google quick login",
          caption: "Login form",
        },
        {
          src: "/images/posts/vip786/support.webp",
          alt: "VIP786 Message Center customer service Telegram and WhatsApp",
          caption: "Customer Service",
        },
      ]}
      faqs={[
        {
          q: "I forgot my VIP786 password. What now?",
          a: "Tap Forgot Password on the login card and follow the in-app recovery. Do not give OTP to anyone on WhatsApp.",
        },
        {
          q: "Why does VIP786 ask for a phone number?",
          a: "The captured login form supports phone number login only, with +92 already selected.",
        },
        {
          q: "Where is VIP786 customer service?",
          a: "Use Customer Service on the login card, or Message Center after login. The captured Support tab lists Online Services, Telegram Official, and WhatsApp Official.",
        },
      ]}
    >
      <h2>VIP786 login steps</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Open the VIP786 app on the phone you registered.</li>
        <li>Tap Login on the red account card.</li>
        <li>Keep +92 and enter the registered mobile number.</li>
        <li>Choose Password Login or Code login.</li>
        <li>Enter the password, optionally tick Remember account password.</li>
        <li>Tap the cream Login button.</li>
      </ol>
      <h2>Code login and Google quick login</h2>
      <p>
        Code login sends a one-time code to the registered phone. Quick login
        showed a Google icon under the cream button. Use those options only
        inside the official app. If login fails, check the number, password,
        and network before you reinstall.
      </p>
      <h2>If you cannot log in</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Confirm you are on the same +92 number used at register.</li>
        <li>Use Forgot Password instead of a third-party “account helper”.</li>
        <li>Open Customer Service from the login card if the account is locked.</li>
      </ul>
      <p>
        New players should finish{" "}
        <Link href="/vip786-register">VIP786 Register</Link> first. After login,
        wallet steps are on the deposit and withdraw pages.
      </p>
    </GuidePage>
  );
}
