import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/misc";

export function PageHero({ eyebrow, title, body, children }: { eyebrow: string; title: ReactNode; body?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-14 pt-12 md:pt-20">
      <div className="pointer-events-none absolute -right-32 -top-48 h-[460px] w-[460px] rounded-full bg-gold-100/60 blur-3xl" />
      <Container className="relative animate-fade-up">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-5 max-w-4xl text-5xl leading-[1.04] text-forest-900 md:text-6xl">{title}</h1>
        {body && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">{body}</p>}
        {children}
      </Container>
    </section>
  );
}
