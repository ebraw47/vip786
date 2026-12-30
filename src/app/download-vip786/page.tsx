import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";
import { APP } from "@/lib/app";
import { buildSiteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildSiteMetadata(
  "Download VIP786 APK for Android Pakistan 2026",
  "Download VIP786 APK for Android Pakistan. Install steps, 14 MB size, Android 5.0+, unknown-apps permission, and first launch. Adults 18+ only.",
  "/download-vip786"
);

export default function DownloadVip786Page() {
  return (
    <GuidePage
      path="/download-vip786"
      title="Download VIP786 APK for Android"
      description="Confirm the file name before you install."
      intro="VIP786 Game is not listed on Google Play, so Android users sideload the APK. This page is the download path used on vip786.pro: tap the gold button, allow Install unknown apps, then open the package from Downloads."
      shots={[
        {
          src: "/images/posts/vip786/home.webp",
          alt: "VIP786 Game lobby with Download now strip on red home screen",
          caption: "Lobby Download now strip",
        },
        {
          src: "/images/posts/vip786/registration-success.webp",
          alt: "VIP786 registration success popup with Download APP button",
          caption: "Download APP after register",
        },
      ]}
      faqs={[
        {
          q: "Is VIP786 APK free to download?",
          a: "Yes. The Android package is free to install. Real-money play after login is separate and carries risk.",
        },
        {
          q: "What size is the VIP786 APK?",
          a: `This guide lists about ${APP.size}. Ranking pages disagree, so check the file size on your phone after download.`,
        },
        {
          q: "Can I install VIP786 on iPhone?",
          a: "An Android APK does not install on iOS. Avoid unknown configuration profiles. Check whether a browser version is offered inside your own session.",
        },
      ]}
    >
      <h2>Before you download VIP786 Game</h2>
      <p>
        Search results for <strong>VIP786 Game Download</strong> mix several
        version labels (V2.14, v3.0.0, V3.04) and file sizes from about 6.3 MB
        to 14 MB. This site keeps <strong>{APP.size}</strong> and{" "}
        <strong>{APP.requires}</strong> so the Additional Info table, install
        notes, and download button stay consistent. Ranking pages that skip
        the live cashier still agree on one point: use a trusted download
        button, not a random Telegram APK.
      </p>
      <h2>VIP786 APK install steps</h2>
      <ol className="list-decimal space-y-2 pl-6">
        <li>Open this page on your Android phone and tap Download VIP786 APK.</li>
        <li>Wait until the file finishes. Keep at least 100 MB free storage.</li>
        <li>If Android asks, allow Install unknown apps for that browser only.</li>
        <li>Open Downloads, tap the VIP786 package, then Install.</li>
        <li>Launch the app. The red lobby should show Login / Register.</li>
        <li>Turn the unknown-apps permission off after install.</li>
      </ol>
      <h2>What you should see after first launch</h2>
      <p>
        The captured home screen is deep red. A top strip says download the app
        to earn Rs 666, with a gold Download now button. Below that sit Deposit,
        VIP, Invite, Hot / Blockchain / 777 Slot / Cards shelves, and Aviator
        tiles from SPRIBE and WG. If your lobby looks like a different brand,
        uninstall and download again from this site.
      </p>
      <h2>After install: register or log in</h2>
      <p>
        New users continue on{" "}
        <Link href="/vip786-register">VIP786 Register</Link>. Returning users
        open <Link href="/vip786-login">VIP786 Login</Link>. Deposit and
        withdraw live on the cashier pages, not on this install guide.
      </p>
      <h2>Install problems</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Parse error: delete the file and download again on stable data.</li>
        <li>App not installed: remove an older VIP786 build first.</li>
        <li>Blocked by Play Protect: only proceed if you trust this download path.</li>
      </ul>
    </GuidePage>
  );
}
