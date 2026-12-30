import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "Responsible Gaming",
  "VIP786 notes for real-money play in Pakistan: 18+ only, spend limits, bonus caution, and when to stop. Adults 18+ only.",
  "/responsible-gaming"
);

export default function ResponsibleGamingPage() {
  return (
    <LegalPage
      title="Responsible Gaming"
      description="VIP786 Game can take real money. Treat every deposit as money you may not see again."
    >
      <p>
        VIP786 Game is a real-money lobby. This page applies when you deposit
        or play. The app can cost more than time. Treat every deposit as money
        you may not see again.
      </p>
      <h2 className="text-xl font-semibold text-foreground">Age line</h2>
      <p>
        VIP786 Game is for people <strong>18 years or older</strong>. If you
        are younger, do not install the APK or create an account.
      </p>
      <h2 className="text-xl font-semibold text-foreground">Rules we ask you to set first</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Decide a weekly PKR cap before you open a wallet or deposit screen</li>
        <li>Stop when the cap is hit — do not “win it back”</li>
        <li>Count bonuses as marketing, not salary</li>
        <li>Step away if a session starts to crowd out sleep, work, or family</li>
      </ul>
      <h2 className="text-xl font-semibold text-foreground">Signals to take seriously</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Borrowing to play or to cover a lost deposit</li>
        <li>Hiding app use from people who share your household</li>
        <li>Irritation or panic when you cannot open the game</li>
        <li>Skipping study, a job, or bills because a session ran long</li>
      </ul>
      <h2 className="text-xl font-semibold text-foreground">What we cannot do</h2>
      <p>
        We do not run the games, so we cannot freeze an account or reverse a
        transfer. Use any limit tools the developer offers. If play is hurting
        you or someone close to you, talk to a trusted person or a local
        counselling service. Major Pakistani cities have mental-health helplines
        that can point you to further help.
      </p>
    </LegalPage>
  );
}
