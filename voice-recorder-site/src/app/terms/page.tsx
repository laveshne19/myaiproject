import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply to using the Recolx Tap website.",
  alternates: { canonical: `${site.basePath}/terms/` },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "About this site",
    p: [
      "This website presents the Recolx Tap AI Voice Recorder (brand RECOLX) and related plans for buyers in India. Using the site means you accept these terms.",
    ],
  },
  {
    h: "Purchases",
    p: [
      "Device purchases are completed on Amazon.in and are governed by Amazon's terms, pricing at the time of order, returns window, and warranty terms shown on the listing. Prices and offers shown on this site (including the launch price and MRP) can change without notice; the Amazon listing at checkout is authoritative.",
    ],
  },
  {
    h: "Plans & app",
    p: [
      "AI plan features (Starter, Pro, Unlimited) are delivered through the Recolx companion app and are subject to the plan terms and usage allowances shown in the app at the time of purchase.",
    ],
  },
  {
    h: "Content & trademarks",
    p: [
      "Site content is provided in good faith for general information. Competitor names (such as Plaud or NeoSapien) belong to their respective owners; references to competitor pricing and features come from public listings at the time of writing and may have changed — verify current details on official pages before relying on them.",
    ],
  },
  {
    h: "Liability",
    p: [
      "The site is provided as-is. To the extent permitted by law, we are not liable for indirect losses arising from use of the site. These terms are governed by the laws of India.",
    ],
  },
  {
    h: "Contact",
    p: [`Questions about these terms: ${site.contactEmail}.`],
  },
];

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 pt-36 pb-24">
        <Container className="mx-auto flex max-w-3xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal">Legal</p>
            <h1 className="text-4xl font-semibold tracking-[-0.02em] text-ink">Terms of Use</h1>
            <p className="text-sm text-ink-faint">Last updated: 2 December 2026</p>
          </header>
          <div className="flex flex-col gap-8 text-[1.02rem] leading-relaxed text-ink-muted">
            {sections.map((s) => (
              <section key={s.h} className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold text-ink">{s.h}</h2>
                {s.p.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
