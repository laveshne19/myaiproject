import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Recolx Tap website handles the information you share with us.",
  alternates: { canonical: `${site.basePath}/privacy/` },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "What we collect",
    p: [
      "When you submit the order-enquiry or newsletter form on this site, we receive the details you type — name, email, phone (if given), quantity, and your message. Nothing is collected from those forms unless you press send.",
      "Like most websites, basic analytics (page views, approximate location, device type) are measured via Google tags to understand how visitors use the site.",
    ],
  },
  {
    h: "How we use it",
    p: [
      "Form submissions are used solely to reply to your enquiry or send the newsletter you asked for. We do not sell or rent your details to anyone.",
      `You can ask us to delete your submitted details at any time by emailing ${site.contactEmail}.`,
    ],
  },
  {
    h: "Where purchases happen",
    p: [
      "Device purchases are completed on Amazon.in under Amazon's own privacy policy and payment systems — this website never sees your payment details.",
      "The Recolx companion app has its own in-app privacy terms covering recordings and transcripts.",
    ],
  },
  {
    h: "Cookies & third parties",
    p: [
      "This site uses Google analytics tags and is hosted on Netlify, whose form service processes form submissions on our behalf. Each operates under its own privacy policy.",
    ],
  },
  {
    h: "Contact",
    p: [`Questions about this policy: ${site.contactEmail}.`],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 pt-36 pb-24">
        <Container className="mx-auto flex max-w-3xl flex-col gap-10">
          <header className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal">Legal</p>
            <h1 className="text-4xl font-semibold tracking-[-0.02em] text-ink">Privacy Policy</h1>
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
