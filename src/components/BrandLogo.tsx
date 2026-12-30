import Image from "next/image";
import { getSiteName } from "@/lib/seo";

const LOGO = {
  src: "/images/brand/vip786-header-logo.webp",
  width: 300,
  height: 90,
} as const;

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export default function BrandLogo({
  className = "h-9 w-auto sm:h-10",
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src={LOGO.src}
      alt={`${getSiteName()} logo`}
      width={LOGO.width}
      height={LOGO.height}
      className={className}
      priority={priority}
      sizes="(max-width: 640px) 160px, 220px"
    />
  );
}
