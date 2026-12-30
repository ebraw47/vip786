import Link from "next/link";
import ScreenshotSlider from "@/components/ScreenshotSlider";
import SiteLayout from "@/components/SiteLayout";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { APP, GUIDE_LINKS, HOWTO_LINKS } from "@/lib/app";
import { getSiteName, getSiteUrl } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema/builders";
import { SCHEMA_CONTEXT } from "@/lib/schema/constants";

export type GuideShot = {
  src: string;
  alt: string;
  caption: string;
};

export type GuideFaq = {
  q: string;
  a: string;
};

interface GuidePageProps {
  path: string;
  title: string;
  description: string;
  intro: string;
  shots?: GuideShot[];
  faqs: GuideFaq[];
  children: React.ReactNode;
}

export default function GuidePage({
  path,
  title,
  description,
  intro,
  shots = [],
  faqs,
  children,
}: GuidePageProps) {
  const pageUrl = `${getSiteUrl().replace(/\/$/, "")}${path}`;
  const breadcrumbs = [
    { label: getSiteName(), href: "/" },
    { label: title },
  ];

  const schema = {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      buildBreadcrumbSchema(breadcrumbs, pageUrl),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <SiteLayout>
      <JsonLd data={schema} />
      <article className="mx-auto max-w-4xl px-5 py-10 sm:px-6 sm:py-12">
        <Breadcrumbs items={breadcrumbs} />
        <header className="mt-4">
          <p className="section-label">VIP786 Game · Pakistan</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-body">{intro}</p>
          <p className="mt-3 text-sm text-muted">
            Adults 18+ only. Wins are never guaranteed. {description}
          </p>
          <div className="mt-6 max-w-sm">
            <a
              href={APP.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-download-classy inline-flex min-h-12 w-full items-center justify-center px-5 py-3 text-sm font-bold"
            >
              {APP.downloadLabel}
            </a>
          </div>
        </header>

        {shots.length > 0 ? (
          <ScreenshotSlider shots={shots} label={`${title} screenshots`} />
        ) : null}

        <div className="legal-content mt-10 space-y-5 text-body leading-relaxed">
          {children}
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-white">FAQ</h2>
          <div className="mt-4 space-y-4">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-border bg-surface/70 px-4 py-3"
              >
                <summary className="cursor-pointer font-semibold text-white">
                  {item.q}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className="mt-12 rounded-2xl border border-border bg-surface/70 p-5">
          <p className="text-sm font-semibold text-white">Related VIP786 pages</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[...HOWTO_LINKS, ...GUIDE_LINKS]
              .filter((item) => item.href !== path)
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-accent-bright hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>
    </SiteLayout>
  );
}
