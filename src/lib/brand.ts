export const BRAND = {
  name: "VIP786",
  shortName: "VIP786",
  domain: "vip786.pro",
  url: "https://vip786.pro",
  wwwUrl: "https://www.vip786.pro",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@vip786.pro",
  facebookUrl: "",
  linkedinUrl: "",
  youtubeUrl: "",
  twitterUrl: "",
  title: "VIP786 APK Download Pakistan 2026 | Official Guide",
  description:
    "Download VIP786 Game APK for Android in Pakistan. Red lobby, JazzCash and EasyPaisa deposits, USDT crypto, register and withdraw steps. Adults 18+ only.",
  locale: "en-PK",
  language: "English",
  region: "Pakistan",
  userAgent: "VIP786-NextJS/1.0",
  foundingLocation: "Pakistan",
} as const;

function looksLikeEmail(value: string | undefined): boolean {
  return Boolean(value && value.includes("@"));
}

export function getBrandName(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_NAME?.trim();
  if (!fromEnv || looksLikeEmail(fromEnv)) {
    return BRAND.name;
  }
  return fromEnv;
}

export function getBrandDomain(): string {
  return BRAND.domain;
}

export function getBrandUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? BRAND.url;
}

export function getBrandTitle(): string {
  return process.env.NEXT_PUBLIC_SITE_TITLE ?? BRAND.title;
}

export function getBrandDescription(): string {
  return process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? BRAND.description;
}
