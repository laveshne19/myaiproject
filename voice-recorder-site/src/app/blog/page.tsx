import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { postsByCategory, posts, featuredPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — AI Voice Recorder Guides & Comparisons",
  description:
    "Honest comparisons (Recolx vs Plaud, vs NeoSapien), buying guides, Indian-language transcription, and plan pricing — the complete AI voice recorder knowledge base for India.",
  alternates: { canonical: `${site.basePath}/blog/` },
  openGraph: {
    title: "Recolx Blog — AI Voice Recorder Guides & Comparisons for India",
    description:
      "109+ guides: Recolx Tap vs Plaud and NeoSapien, Hindi transcription, buying advice, and plan pricing for India.",
    url: `${site.basePath}/blog/`,
    type: "website",
  },
};

function PostCard({ slug, title, description, date }: { slug: string; title: string; description: string; date: string }) {
  return (
    <Link
      href={`/blog/${slug}/`}
      className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:bg-white/[0.06]"
    >
      <time dateTime={date} className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
        {new Date(date + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
      </time>
      <h3 className="text-base font-semibold leading-snug tracking-tight text-ink group-hover:text-signal">
        {title}
      </h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">{description}</p>
    </Link>
  );
}

export default function BlogIndex() {
  const groups = postsByCategory();
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 pt-36 pb-24">
        <Container className="flex flex-col gap-16">
          <header className="flex max-w-3xl flex-col gap-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal">The Recolx Blog</p>
            <h1 className="text-balance text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
              Everything India asks before buying an AI voice recorder.
            </h1>
            <p className="text-lg leading-relaxed text-ink-muted">
              {posts.length} honest guides and comparisons — Recolx Tap vs Plaud and NeoSapien,
              Indian-language transcription, plan pricing, and workflows for every profession.
            </p>
          </header>

          <section className="flex flex-col gap-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-ink-faint">Start here</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((p) => (
                <PostCard key={p.slug} {...p} />
              ))}
            </div>
          </section>

          {groups.map((g) => (
            <section key={g.key} id={g.key} className="flex flex-col gap-6">
              <div className="flex items-baseline justify-between gap-4 border-t border-border pt-10">
                <h2 className="text-xl font-semibold tracking-tight text-ink">{g.label}</h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  {g.posts.length} articles
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.posts.map((p) => (
                  <PostCard key={p.slug} {...p} />
                ))}
              </div>
            </section>
          ))}
        </Container>
      </main>
      <Footer />
      <StickyBuyBar />
    </>
  );
}
