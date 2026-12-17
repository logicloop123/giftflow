import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/motion";

export function CtaBand() {
  return (
    <section className="pb-24">
      <Container>
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] bg-forest-900 px-8 py-16 text-center text-ivory md:px-16 md:py-20">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-forest-700 blur-3xl" />
            <p className="relative text-xs font-bold uppercase tracking-[0.22em] text-gold">Let&apos;s talk</p>
            <h2 className="font-display relative mx-auto mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">Planning Your Next Corporate Gifting Order?</h2>
            <p className="relative mx-auto mt-5 max-w-xl text-ivory/65">Share your requirements and receive a curated proposal with indicative pricing within one business day.</p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/quote" variant="gold" size="lg">Get a Custom Quote <ArrowRight className="h-4 w-4" /></ButtonLink>
              <ButtonLink href="/catalogue" variant="light" size="lg">Browse Catalogue</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
