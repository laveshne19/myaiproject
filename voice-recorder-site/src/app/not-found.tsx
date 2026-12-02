import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="flex flex-1 items-center pt-36 pb-24">
        <Container className="flex flex-col items-start gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal">404</p>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
            That page didn&apos;t make the recording.
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-ink-muted">
            The link may be old or mistyped. Everything worth reading is one click away.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/">Back to home</Button>
            <Button href="/blog/" variant="secondary">
              Browse the blog
            </Button>
          </div>
          <Link href="/#order" className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline">
            Or ask us directly →
          </Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
