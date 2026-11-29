import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { fadeUp } from "@/lib/motion";
import { featuredPosts, posts, categories } from "@/lib/blog";

export function BlogTeaser() {
  return (
    <section id="blog" className="relative py-28 lg:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Compare before you buy"
          title="The honest research, already done."
          description={`${posts.length} guides and comparisons — Recolx vs Plaud, vs NeoSapien Neo 1, Indian-language transcription, and the real cost of every plan.`}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((p, i) => (
            <Reveal key={p.slug} variants={fadeUp} delay={(i % 3) * 0.06}>
              <Link
                href={`/blog/${p.slug}/`}
                className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-white/[0.03] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-border-strong hover:bg-white/[0.06]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal">
                  {categories[p.category]}
                </span>
                <h3 className="text-base font-semibold leading-snug tracking-tight text-ink group-hover:text-signal">
                  {p.title}
                </h3>
                <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">{p.description}</p>
                <span className="flex items-center gap-1.5 text-sm text-signal">
                  Read the comparison <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal variants={fadeUp}>
          <div className="flex justify-center">
            <Link
              href="/blog/"
              className="flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-white/5"
            >
              Browse all {posts.length} articles <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
