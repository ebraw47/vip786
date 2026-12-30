"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";

const faqs = [
  {
    question: "What is VIP786 Game?",
    answer:
      "VIP786 Game is a Pakistan-facing Android lobby with a deep red UI, Aviator and slot tiles, JazzCash and EasyPaisa cashiers, and USDT crypto. This site documents the APK path on vip786.pro. Adults 18+ only.",
  },
  {
    question: "How do I download the VIP786 APK?",
    answer:
      "Tap Download VIP786 APK on this site, allow Install unknown apps for that browser, then open the file from Downloads. Ranking pages disagree on version labels; this guide lists about 14 MB and Android 5.0+.",
  },
  {
    question: "How do I register and log in?",
    answer:
      "The live form supports phone register and login with +92. You can use password or code, paste a referral if you have one, and tick the 18+ agreement. Forgot Password and Customer Service sit under the cream Login button.",
  },
  {
    question: "Which payment methods does VIP786 show?",
    answer:
      "Online deposit lists Scan with EasyPaisa, Scan with JazzCash, EasyPaisa and JazzCash in the Rs 100–50,000 band. Crypto lists USDT-TRC20 and USDT-ERC20. Withdraw receiving accounts list JazzCash and Easypaisa.",
  },
  {
    question: "Is VIP786 safe or legit?",
    answer:
      "No guide can mark VIP786 as 100% safe. Licence and ownership are not independently verified. Use this download path, never share OTP or wallet PIN, and treat play as paid entertainment. Adults 18+ only.",
  },
  {
    question: "Do you guarantee bonuses or earnings?",
    answer:
      "No. Download, invite, first-deposit and VIP figures on banners are marketing until Promo lists wagering and expiry. Wins are never guaranteed.",
  },
  {
    question: "What is the minimum deposit and withdrawal?",
    answer:
      "The captured Online deposit field showed Min 100 ~ Max 50,000. Request withdrawal showed Min 200. Confirm the live cashier before you pay or cash out.",
  },
  {
    question: "Can I install VIP786 on iPhone?",
    answer:
      "An Android APK does not install on iOS. Avoid unknown configuration profiles. Use an Android phone for the package documented on this site.",
  },
  {
    question: "How do I report a wrong step on this site?",
    answer: `Email ${BRAND.email} with the page URL and a screenshot of the live VIP786 screen. Account, OTP, and cash-out issues belong with in-app Customer Service.`,
  },
];

export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-border py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <p className="section-label">FAQ</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          VIP786 Game questions
        </h2>
        <p className="mt-3 text-body">
          Short answers for download, register, JazzCash deposit, and withdraw.
          Email{" "}
          <a
            href={`mailto:${BRAND.email}`}
            className="font-medium text-accent-bright hover:text-white"
          >
            {BRAND.email}
          </a>{" "}
          if a screenshot on this site is outdated.
        </p>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="text-base font-semibold text-white sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong text-accent-bright transition ${
                      open ? "rotate-45 bg-accent/15" : "bg-surface-raised"
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl text-sm leading-relaxed text-body sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
