import { DOWNLOAD_PLATFORMS } from "@/lib/downloads";

function PlatformIcon({ id }: { id: string }) {
  const className = "h-5 w-5 shrink-0";

  if (id === "android") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.523 15.3414C17.1568 15.3414 16.8524 15.0369 16.8524 14.6707C16.8524 14.3046 17.1568 14 17.523 14C17.8891 14 18.1936 14.3046 18.1936 14.6707C18.1936 15.0369 17.8891 15.3414 17.523 15.3414ZM6.47697 15.3414C6.11082 15.3414 5.80635 15.0369 5.80635 14.6707C5.80635 14.3046 6.11082 14 6.47697 14C6.84312 14 7.14759 14.3046 7.14759 14.6707C7.14759 15.0369 6.84312 15.3414 6.47697 15.3414ZM17.7875 9.00003L19.9443 5.27986C20.0563 5.08637 19.9905 4.83755 19.797 4.7256C19.6035 4.61365 19.3547 4.67941 19.2428 4.8729L17.0273 8.71503C15.5345 8.03816 13.8206 7.66669 12 7.66669C10.1794 7.66669 8.46553 8.03816 6.97272 8.71503L4.75725 4.8729C4.6453 4.67941 4.39648 4.61365 4.20299 4.7256C4.0095 4.83755 3.94374 5.08637 4.05569 5.27986L6.21251 9.00003C3.10914 10.783 1 14.0292 1 17.6667V18.3334C1 18.8856 1.44772 19.3334 2 19.3334H22C22.5523 19.3334 23 18.8856 23 18.3334V17.6667C23 14.0292 20.8909 10.783 17.7875 9.00003Z" />
      </svg>
    );
  }

  return null;
}

interface DownloadButtonsProps {
  layout?: "hero" | "compact" | "items";
  className?: string;
}

export default function DownloadButtons({
  layout = "hero",
  className = "",
}: DownloadButtonsProps) {
  const platform = DOWNLOAD_PLATFORMS[0];

  if (layout === "compact") {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        <a
          href={platform.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-download-classy inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold"
        >
          <PlatformIcon id={platform.id} />
          {platform.label}
        </a>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`} role="group" aria-label="Download VIP786 APK">
      <a
        id="download-android"
        href={platform.href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-download-classy flex min-h-[3.5rem] w-full items-center justify-center gap-2.5 px-5 py-3.5 text-base font-bold"
      >
        <PlatformIcon id={platform.id} />
        {platform.label}
      </a>
    </div>
  );
}
