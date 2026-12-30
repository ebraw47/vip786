import FacebookIcon from "@/components/FacebookIcon";
import LinkedInIcon from "@/components/LinkedInIcon";
import XIcon from "@/components/XIcon";
import YouTubeIcon from "@/components/YouTubeIcon";
import { BRAND } from "@/lib/brand";

const shellClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border transition hover:bg-white/5";

type SocialLinksProps = {
  className?: string;
  mutedBorder?: boolean;
};

export default function SocialLinks({
  className = "mt-3 flex flex-wrap gap-2",
  mutedBorder = false,
}: SocialLinksProps) {
  const items = [
    BRAND.facebookUrl
      ? {
          href: BRAND.facebookUrl,
          label: "VIP786 on Facebook",
          icon: <FacebookIcon className="h-5 w-5" />,
          className: "text-[#1877F2]",
        }
      : null,
    BRAND.youtubeUrl
      ? {
          href: BRAND.youtubeUrl,
          label: "VIP786 on YouTube",
          icon: <YouTubeIcon className="h-5 w-5" />,
          className: "text-[#FF0000]",
        }
      : null,
    BRAND.twitterUrl
      ? {
          href: BRAND.twitterUrl,
          label: "VIP786 on X",
          icon: <XIcon className="h-5 w-5" />,
          className: "text-[#E7E9EA]",
        }
      : null,
    BRAND.linkedinUrl
      ? {
          href: BRAND.linkedinUrl,
          label: "VIP786 on LinkedIn",
          icon: <LinkedInIcon className="h-5 w-5" />,
          className: "text-[#0A66C2]",
        }
      : null,
  ].filter(Boolean) as Array<{
    href: string;
    label: string;
    icon: React.ReactNode;
    className: string;
  }>;

  if (items.length === 0) return null;

  const shell = mutedBorder
    ? shellClass.replace("border-border", "border-border/80")
    : shellClass;

  return (
    <div className={className}>
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={`${shell} ${item.className}`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
