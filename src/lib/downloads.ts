import { APP } from "@/lib/app";

export type DownloadPlatform = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  description: string;
  primary?: boolean;
};

export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
  {
    id: "android",
    label: "Download VIP786 APK",
    shortLabel: "APK",
    href: APP.downloadUrl,
    description: "Android APK for VIP786 Game",
    primary: true,
  },
];
