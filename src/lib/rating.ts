import type { Post } from "@/types/post";

export interface PostRatingData {
  value: number;
  count: number;
}

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash + slug.charCodeAt(i) * (i + 1)) % 9973;
  }
  return hash;
}

/**
 * Only return a rating when frontmatter has real figures.
 * Do not invent AggregateRating counts for schema or the hero.
 */
export function getPostRating(post: Post): PostRatingData | null {
  const explicitValue = post.ratingValue;
  const explicitCount = post.ratingCount;

  if (
    typeof explicitValue === "number" &&
    Number.isFinite(explicitValue) &&
    explicitValue >= 1 &&
    explicitValue <= 5 &&
    typeof explicitCount === "number" &&
    Number.isFinite(explicitCount) &&
    explicitCount >= 1
  ) {
    return {
      value: Math.round(explicitValue * 10) / 10,
      count: Math.round(explicitCount),
    };
  }

  return null;
}

/** Stable fallback app facts when frontmatter omits version / size / etc. */
export function getPostAppFacts(post: Post): {
  version: string;
  size: string;
  requires: string;
  platform: string;
} {
  const hash = hashSlug(post.slug);
  const major = 1 + (hash % 4);
  const minor = hash % 10;
  const patch = (hash * 3) % 12;
  const sizeMb = 28 + (hash % 55);

  return {
    version: post.appVersion || `${major}.${minor}.${patch}`,
    size: post.appSize || `${sizeMb} MB`,
    requires: post.appRequires || "Android 5.0+",
    platform: post.appPlatform || "Android",
  };
}
