import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { categories, postBySlug, posts, relatedPosts } from "@/lib/blog";
import { competitorDisclaimer, BlogTable } from "@/lib/blog/compose";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug.get(slug);
  if (!post) return {};
  const url = `${site.basePath}/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

function Table({ table }: { table: BlogTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-border">
      <table className="w-full min-w-[480px] border-collapse text-sm">
        <thead>
          <tr className="bg-white/[0.04]">
            {table.headers.map((h) => (
              <th key={h} className="px-4 py-3 text-left font-semibold text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-t border-border">
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 leading-relaxed ${j === 0 ? "font-medium text-ink" : "text-ink-muted"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug.get(slug);
  if (!post) notFound();

  const url = `${site.url}${site.basePath}/blog/${post.slug}/`;
  const related = relatedPosts(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: "en-IN",
        mainEntityOfPage: url,
        image: `${site.url}${site.basePath}${site.ogImage}`,
        author: { "@type": "Organization", name: "Recolx", url: `${site.url}${site.basePath}` },
        publisher: { "@id": `${site.url}/#organization` },
        about: { "@type": "Product", name: site.fullName, "@id": `${site.url}/#product` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}${site.basePath}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}${site.basePath}/blog/` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main" className="flex-1 pt-36 pb-24">
        <Container className="mx-auto flex max-w-3xl flex-col gap-10">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
            <Link href="/" className="hover:text-ink-muted">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog/" className="hover:text-ink-muted">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-signal">{categories[post.category]}</span>
          </nav>

          <header className="flex flex-col gap-5">
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
              {post.title}
            </h1>
            <time dateTime={post.date} className="text-sm text-ink-faint">
              {new Date(post.date + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })} · Recolx Team
            </time>
          </header>

          <article className="flex flex-col gap-6 text-[1.05rem] leading-[1.75] text-ink-muted">
            {post.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-lg text-ink" : undefined}>{p}</p>
            ))}

            {post.sections.map((s) => (
              <section key={s.h} className="flex flex-col gap-4 pt-4">
                <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{s.h}</h2>
                {s.p.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.table && <Table table={s.table} />}
              </section>
            ))}

            <section className="flex flex-col gap-4 pt-4">
              <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">Frequently asked questions</h2>
              {post.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-border bg-white/[0.02] p-5">
                  <h3 className="mb-2 text-base font-semibold text-ink">{f.q}</h3>
                  <p className="text-sm leading-relaxed">{f.a}</p>
                </div>
              ))}
            </section>

            <section className="mt-2 rounded-3xl border border-signal/30 bg-gradient-to-b from-signal/[0.08] to-transparent p-7">
              <h2 className="text-lg font-semibold text-ink">The bottom line</h2>
              <p className="mt-3">{post.verdict}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href={site.amazonUrl}>
                  Buy Recolx Tap — ₹{site.price.display} ({site.price.discountPercent}% off)
                </Button>
                <Button href="/#pricing" variant="secondary">
                  See plans & pricing
                </Button>
              </div>
            </section>

            {post.competitorNote && (
              <p className="text-xs leading-relaxed text-ink-faint">{competitorDisclaimer}</p>
            )}
          </article>

          <aside className="flex flex-col gap-6 border-t border-border pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-ink-faint">Keep reading</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}/`}
                  className="group rounded-2xl border border-border bg-white/[0.02] p-5 transition-colors hover:border-border-strong hover:bg-white/[0.05]"
                >
                  <h3 className="text-sm font-semibold leading-snug text-ink group-hover:text-signal">{r.title}</h3>
                </Link>
              ))}
            </div>
          </aside>
        </Container>
      </main>
      <Footer />
      <StickyBuyBar />
    </>
  );
}
