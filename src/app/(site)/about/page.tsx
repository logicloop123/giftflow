import Image from "next/image";
import type { Metadata } from "next";
import { Eye, Handshake, Heart, Layers, Target } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Container, SectionHeading } from "@/components/ui/misc";
import { Reveal, TiltCard } from "@/components/ui/motion";
import { INDUSTRIES } from "@/data/catalog";
import { imgUrl } from "@/data/images";

export const metadata: Metadata = { title: "About Us" };

const VALUES = [
  { icon: Heart, title: "Meaning over transaction", body: "A gift should strengthen a relationship, not just tick a box." },
  { icon: Handshake, title: "Partner-first", body: "We grow alongside the manufacturers and artisans in our network." },
  { icon: Layers, title: "Simplicity at scale", body: "Ten units or ten thousand — the experience stays effortless." },
];

const MODEL = [
  ["Curated catalogue", "Products selected for quality, brandability and value."],
  ["Partner network", "Third-party manufacturers, wholesalers and customisation vendors."],
  ["Managed fulfilment", "Packaging, quality checks and delivery coordinated by GiftFlow."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About GiftFlow" title={<>We believe corporate gifting should be <em className="italic text-gold-600">more than a transaction.</em></>} />

      <section className="pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-5 text-[17px] leading-relaxed text-ink/85">
              <p>GiftFlow was created to simplify the way businesses approach corporate gifting.</p>
              <p>We believe corporate gifting should be more than a transaction. It should strengthen professional relationships, appreciate employees and create memorable experiences.</p>
              <p>Our platform brings together curated products, customisation partners and fulfilment services to make corporate gifting easier for businesses of every size.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-5 grid-rows-2 gap-4 h-[420px]">
              <TiltCard className="col-span-3 row-span-2 rounded-3xl shadow-lift">
                <div className="relative h-full overflow-hidden rounded-3xl"><Image src={imgUrl("teamMeeting", 900)} alt="Team planning a gifting programme" fill sizes="30vw" className="object-cover" /></div>
              </TiltCard>
              <TiltCard className="col-span-2 rounded-3xl shadow-lift">
                <div className="relative h-full overflow-hidden rounded-3xl"><Image src={imgUrl("tissueWrap", 600)} alt="Gift packaging" fill sizes="20vw" className="object-cover" /></div>
              </TiltCard>
              <TiltCard className="col-span-2 rounded-3xl shadow-lift">
                <div className="relative h-full overflow-hidden rounded-3xl"><Image src={imgUrl("parcel", 600)} alt="Delivery" fill sizes="20vw" className="object-cover" /></div>
              </TiltCard>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="grain h-full rounded-[2rem] bg-forest p-10 text-ivory">
              <Eye className="h-7 w-7 text-gold" />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-gold">Our vision</p>
              <p className="font-display mt-3 text-3xl leading-snug md:text-4xl">To become a trusted corporate gifting partner for businesses across India.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-[2rem] border border-line bg-ivory p-10">
              <Target className="h-7 w-7 text-gold-600" />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-gold-600">Our mission</p>
              <p className="font-display mt-3 text-2xl leading-snug text-forest-900 md:text-3xl">Make thoughtful, branded gifting effortless — with honest pricing, dependable partners and one accountable point of contact.</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-ivory py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="How we operate" title="An asset-light model built on partnerships." body="We don't manufacture products ourselves. Instead, we orchestrate a network of specialists — and take responsibility for the outcome." /></Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {MODEL.map(([t, b], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full rounded-3xl border border-line bg-cream p-8">
                  <p className="font-display text-5xl text-gold/70">0{i + 1}</p>
                  <h3 className="font-display mt-4 text-2xl text-forest-900">{t}</h3>
                  <p className="mt-2 text-muted">{b}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {VALUES.map(({ icon: I, title, body }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="flex gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-600"><I className="h-5 w-5" /></div>
                  <div>
                    <p className="font-semibold text-forest-900">{title}</p>
                    <p className="mt-1 text-sm text-muted">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Who we serve" title="Businesses of every size, across industries." align="center" /></Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {[...INDUSTRIES, "SMEs & Startups", "Large Enterprises"].map((i) => (
              <span key={i} className="rounded-full border border-line bg-ivory px-5 py-2.5 text-sm font-semibold text-forest-900 shadow-[0_3px_0_0_var(--color-line)]">{i}</span>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
