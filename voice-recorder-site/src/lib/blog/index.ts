import { categories, CategoryKey, Post } from "./compose";
import { plaudPosts } from "./posts/plaud";
import { neosapienPosts } from "./posts/neosapien";
import { personaPosts } from "./posts/personas";
import { languagePosts } from "./posts/languages";
import { useCasePosts } from "./posts/usecases";
import { alternativePosts } from "./posts/alternatives";
import { buyingPosts } from "./posts/buying";
import { planPosts, howtoPosts } from "./posts/plans";

export { categories } from "./compose";
export type { Post, CategoryKey, BlogSection, BlogTable } from "./compose";

const all: Post[] = [
  ...plaudPosts,
  ...neosapienPosts,
  ...personaPosts,
  ...languagePosts,
  ...useCasePosts,
  ...alternativePosts,
  ...buyingPosts,
  ...planPosts,
  ...howtoPosts,
];

// Fail the build on duplicate slugs rather than silently shadowing pages.
const seen = new Set<string>();
for (const p of all) {
  if (seen.has(p.slug)) throw new Error(`Duplicate blog slug: ${p.slug}`);
  seen.add(p.slug);
}

export const posts: Post[] = [...all].sort((a, b) => (a.date < b.date ? 1 : -1));

export const postBySlug = new Map(posts.map((p) => [p.slug, p]));

export function postsByCategory(): { key: CategoryKey; label: string; posts: Post[] }[] {
  return (Object.keys(categories) as CategoryKey[]).map((key) => ({
    key,
    label: categories[key],
    posts: posts.filter((p) => p.category === key),
  }));
}

export function relatedPosts(post: Post, count = 4): Post[] {
  const same = posts.filter((p) => p.category === post.category && p.slug !== post.slug);
  const others = posts.filter((p) => p.category !== post.category && p.slug !== post.slug);
  return [...same, ...others].slice(0, count);
}

/** Hand-picked flagship posts for the homepage teaser and footer. */
export const featuredSlugs = [
  "recolx-tap-vs-plaud-note-india",
  "recolx-tap-vs-neosapien-neo-1",
  "best-ai-voice-recorder-india-2026",
  "recolx-vs-plaud-plans-price-comparison",
  "hindi-voice-recorder-with-transcription",
  "best-ai-voice-recorder-under-10000",
] as const;

export const featuredPosts: Post[] = featuredSlugs
  .map((s) => postBySlug.get(s))
  .filter((p): p is Post => Boolean(p));
