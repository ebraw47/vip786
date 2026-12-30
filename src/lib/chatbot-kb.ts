import { BRAND } from "@/lib/brand";
import type { ChatGame } from "@/lib/chatbot-catalog";

export type ChatReply = {
  text: string;
  links?: Array<{ label: string; href: string }>;
};

export const CHAT_SUGGESTIONS = [
  "Download",
  "Deposit",
  "Withdrawal",
  "Contact information",
] as const;

function guideLinks() {
  return [
    { label: "Download VIP786", href: "/download-vip786" },
    { label: "VIP786 Register", href: "/vip786-register" },
    { label: "VIP786 Login", href: "/vip786-login" },
    { label: "Deposit", href: "/deposit-money-in-vip786" },
    { label: "Withdraw", href: "/withdraw-money-from-vip786" },
  ];
}

function findMentionedGame(q: string, games: ChatGame[]): ChatGame | undefined {
  const lower = q.toLowerCase();
  return games.find((g) =>
    g.matchKeys.some((key) => key.length >= 2 && lower.includes(key))
  );
}

export function answerChat(input: string, games: ChatGame[] = []): ChatReply {
  const q = input.trim();
  if (!q) {
    return {
      text: `Ask about VIP786 download, deposit, withdrawal, or contact. Desk email: ${BRAND.email}.`,
      links: guideLinks(),
    };
  }

  if (
    /\b(contact|email|mail|inbox|reach|admin\s*email|helpline|contact\s+information|get\s+in\s+touch)\b/i.test(
      q
    )
  ) {
    return {
      text: `Contact information: ${BRAND.email}. We help with guide corrections — we do not process deposits/withdrawals or recover game accounts.`,
      links: [
        { label: "Contact page", href: "/contact-us" },
        { label: `Email ${BRAND.email}`, href: `mailto:${BRAND.email}` },
      ],
    };
  }

  if (/\b(withdraw|withdrawal|cash\s*out|cashout|payout|redeem)\b/i.test(q)) {
    const game = findMentionedGame(q, games) ?? games[0];
    return {
      text: game
        ? `${game.name}: ${game.withdrawNote}`
        : "Open Withdraw, bind JazzCash or Easypaisa in your own name, then request a cash-out from the live minimum.",
      links: [{ label: "Withdraw guide", href: "/withdraw-money-from-vip786" }],
    };
  }

  if (
    /\b(deposit|top\s*up|topup|recharge|add\s*(money|funds|balance)|usdt|trc20|jazz\s*cash|easypaisa|raast)\b/i.test(
      q
    )
  ) {
    const game = findMentionedGame(q, games) ?? games[0];
    return {
      text: game
        ? `${game.name}: ${game.depositNote}`
        : "Open Deposit → Online deposit for JazzCash / EasyPaisa, or Crypto for USDT. Pay only the live order.",
      links: [{ label: "Deposit guide", href: "/deposit-money-in-vip786" }],
    };
  }

  if (/\b(register|signup|sign\s*up|create\s+account)\b/i.test(q)) {
    return {
      text: "VIP786 register is phone-only with +92, password or code, optional referral, and an 18+ tick.",
      links: [{ label: "VIP786 Register", href: "/vip786-register" }],
    };
  }

  if (/\b(login|log\s*in|sign\s*in|password)\b/i.test(q)) {
    return {
      text: "VIP786 login uses the same +92 phone field, password or code, Forgot Password, and Customer Service.",
      links: [{ label: "VIP786 Login", href: "/vip786-login" }],
    };
  }

  if (
    /\b(admin|owner|founder|editor|team|who\s+(are\s+you|runs)|who\s+we\s+are|about\s+(you|the\s+site))\b/i.test(
      q
    )
  ) {
    return {
      text: `VIP786 on ${BRAND.domain} is a guide desk in ${BRAND.foundingLocation}. We document the Game — we do not operate the wallet or hold player funds.`,
      links: [{ label: "Who we are", href: "/who-we-are" }],
    };
  }

  if (/\b(18\+|under\s*18|responsible\s+gam|adult|minor)\b/i.test(q)) {
    return {
      text: "VIP786 Game is 18+ only. Under 18 is not allowed.",
      links: [{ label: "Responsible gaming", href: "/responsible-gaming" }],
    };
  }

  if (/\b(download|apk|install|sideload)\b/i.test(q)) {
    return {
      text: "Tap Download VIP786 APK → allow Install unknown apps → install from Downloads. Prefer this site’s button over random WhatsApp files.",
      links: [{ label: "Download VIP786", href: "/download-vip786" }],
    };
  }

  if (/^(hi|hello|hey|salam|assalam)\b/i.test(q)) {
    return welcomeMessage(games);
  }

  if (/^(thanks|thank\s*you|thx|ok|okay)\b/i.test(q)) {
    return {
      text: "You're welcome. Ask about download, deposit, withdrawal, or contact anytime.",
      links: [{ label: "Contact us", href: "/contact-us" }],
    };
  }

  return {
    text: `I can help with VIP786 download, register, login, deposit, withdrawal, or contact (${BRAND.email}).`,
    links: guideLinks(),
  };
}

export function welcomeMessage(_games: ChatGame[] = []): ChatReply {
  return {
    text: `Welcome to ${BRAND.name}. Ask about download, deposit, withdrawal, or contact information.`,
    links: [
      { label: "Download VIP786", href: "/download-vip786" },
      { label: "Contact", href: "/contact-us" },
      { label: `Email ${BRAND.email}`, href: `mailto:${BRAND.email}` },
    ],
  };
}
