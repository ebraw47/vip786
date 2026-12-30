import { APP } from "@/lib/app";

const trustItems = [
  {
    title: "ANDROID APK",
    detail: "Free install",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3.2 5.2 6v5.2c0 4.3 2.8 7.4 6.8 8.6 4-1.2 6.8-4.3 6.8-8.6V6L12 3.2Z"
        />
        <path
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9.2 12 1.9 1.9 3.8-3.8"
        />
      </svg>
    ),
  },
  {
    title: "FAST INSTALL",
    detail: `About ${APP.size}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.2 2.4 5.6 13.1c-.3.4 0 1 .5 1h5l-1.4 7.3c-.1.6.7.9 1.1.4l7.7-10.8c.3-.4 0-1-.5-1h-5.1l1.4-6.9c.1-.6-.7-1-1.1-.7Z" />
      </svg>
    ),
  },
  {
    title: "THIS SITE",
    detail: "Guide link",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="9.5" rx="2" strokeWidth="1.8" />
        <path
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"
        />
      </svg>
    ),
  },
] as const;

const sizeItems = [
  {
    title: "This site",
    detail: "vip786.pro",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 3.5h7.2L19 8.2V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7.5 3.5H7Zm7 1.7V8h3.1L14 5.2Z" />
      </svg>
    ),
  },
  {
    title: APP.size,
    detail: "APK size",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.2 15.8 13.4 4.6c.5-.6 1.5-.1 1.3.7l-1.3 5.1h5.2c.7 0 1.1.8.6 1.3L10 21.2c-.5.6-1.5.1-1.3-.7l1.2-5.2H4.8c-.7 0-1.1-.8-.6-1.5Z" />
      </svg>
    ),
  },
  {
    title: "5.0+",
    detail: "Android",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <rect x="7" y="2.8" width="10" height="18.4" rx="2.2" strokeWidth="1.8" />
        <path strokeWidth="1.8" strokeLinecap="round" d="M10.4 18.4h3.2" />
      </svg>
    ),
  },
] as const;

export default function HeroFillPanel() {
  return (
    <div className="hero-fill">
      <div className="hero-fill__about">
        <span className="hero-fill__shield" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              strokeWidth="1.7"
              strokeLinejoin="round"
              d="M12 3.4 5.4 6.1v5.3c0 4.2 2.7 7.2 6.6 8.4 3.9-1.2 6.6-4.2 6.6-8.4V6.1L12 3.4Z"
            />
            <path
              strokeWidth="1.7"
              strokeLinejoin="round"
              d="m12 8.1 1.15 2.3 2.55.37-1.85 1.8.44 2.54L12 14.1l-2.29 1.01.44-2.54-1.85-1.8 2.55-.37L12 8.1Z"
            />
          </svg>
        </span>
        <div>
          <p>
            <span>VIP786</span> is a Pakistan-facing Android lobby with JazzCash,
            EasyPaisa and USDT. Use this page to download, install, and avoid fake
            copies.
          </p>
          <em>For adults aged 18+ only.</em>
        </div>
      </div>

      <div className="hero-fill__trust">
        {trustItems.map((item) => (
          <div key={item.title} className="hero-fill__trust-item">
            <span className="hero-fill__icon">{item.icon}</span>
            <strong>{item.title}</strong>
            <span>{item.detail}</span>
          </div>
        ))}
      </div>

      <div className="hero-fill__cta">
        <a
          href={APP.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-download-classy hero-download-btn"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1ZM5 18a1 1 0 0 1 1 1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1Z" />
          </svg>
          DOWNLOAD VIP786
        </a>
      </div>

      <p className="hero-fill__verified">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path
            strokeWidth="1.8"
            strokeLinejoin="round"
            d="M12 3.4 5.4 6.1v5.3c0 4.2 2.7 7.2 6.6 8.4 3.9-1.2 6.6-4.2 6.6-8.4V6.1L12 3.4Z"
          />
          <path
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m9.1 12 1.9 1.9 3.9-3.9"
          />
        </svg>
        Download from vip786.pro
      </p>

      <div className="hero-fill__sizes">
        {sizeItems.map((item) => (
          <div key={item.title} className="hero-fill__size-item">
            <span className="hero-fill__icon">{item.icon}</span>
            <div>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="hero-fill__meta">
        Version {APP.version} · Size {APP.size} · {APP.requires}
      </p>
    </div>
  );
}
