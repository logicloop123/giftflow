import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BoxTransformer } from "@/components/site/box-transformer";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, SectionHeading } from "@/components/ui/misc";
import { Reveal, TiltCard } from "@/components/ui/motion";
import { CUSTOMISATION_SERVICES } from "@/data/catalog";
import { imgUrl } from "@/data/images";

export const metadata: Metadata = { title: "Custom Gifting" };

const PROCESS = [
  ["Share your brand assets", "Logo files, colours and any brand guidelines."],
  ["Receive digital proofs", "Mock-ups of each product and the packaging within 48 hours."],
  ["Approve a sample", "Optional physical sample for orders above 100 units."],
  ["Production & QC", "Partners produce; we inspect every batch before dispatch."],
];

export default function CustomGiftingPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom gifting"
        title={<>Gifts that look and feel <em className="italic text-gold-600">unmistakably yours.</em></>}
        body="Personalised packages for businesses that want every gift to carry their brand — from a single engraved pen to a thousand onboarding kits."
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="#box" size="lg">See it in 3D <ArrowRight className="h-4 w-4" /></ButtonLink>
          <ButtonLink href="/quote" size="lg" variant="light">Request a Quote</ButtonLink>
        </div>
      </PageHero>

      <section className="pb-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMISATION_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <TiltCard className="group h-full rounded-3xl">
                  <article className="h-full overflow-hidden rounded-3xl border border-line bg-ivory shadow-soft">
                    <div className="relative h-48 overflow-hidden bg-sand">
                      <Image src={imgUrl(s.image, 700)} alt={s.title} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-forest text-gold shadow-[0_4px_0_0_var(--color-forest-900)]">
                        <Icon name={s.icon} className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl text-forest-900">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="box" className="scroll-mt-24 pb-24">
        <Container>
          <Reveal>
            <BoxTransformer />
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Customisation process" title="Proof first. Produce second." body="Nothing goes into production until you've approved exactly how it will look." />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-4">
            {PROCESS.map(([t, b], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full rounded-3xl border border-line bg-ivory p-7">
                  <p className="font-display text-5xl text-gold/70">0{i + 1}</p>
                  <h3 className="font-display mt-4 text-xl text-forest-900">{t}</h3>
                  <p className="mt-2 text-sm text-muted">{b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
