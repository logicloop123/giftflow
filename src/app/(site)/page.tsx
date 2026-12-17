import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/site/hero";
import { CtaBand } from "@/components/site/cta-band";
import { ProductCard } from "@/components/site/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, SectionHeading } from "@/components/ui/misc";
import { Reveal, TiltCard } from "@/components/ui/motion";
import { BUDGETS, INDUSTRIES, OCCASIONS, PRODUCTS, SERVICES, STEPS, WHY, budgetOf } from "@/data/catalog";
import { imgUrl } from "@/data/images";

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const budgetCounts = Object.fromEntries(BUDGETS.map((b) => [b.id, PRODUCTS.filter((p) => budgetOf(p) === b.id).length]));

  return (
    <>
      <Hero />

      {/* Industries strip */}
      <section className="border-y border-line bg-ivory/70">
        <Container className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Built for</span>
          {INDUSTRIES.map((i) => (
            <span key={i} className="font-display text-[17px] text-forest-900/70">{i}</span>
          ))}
        </Container>
      </section>

      {/* What we do */}
      <section className="py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="What we do" title={<>One partner for every<br className="hidden md:block" /> gifting requirement.</>} body="We work with a vetted network of Indian manufacturers, wholesalers and customisation partners — so you get one point of contact, not ten vendors." />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <TiltCard className="h-full rounded-3xl">
                  <div className="h-full rounded-3xl border border-line bg-ivory p-8 shadow-soft">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-gold shadow-[0_4px_0_0_var(--color-forest-900)]">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </div>
                    <p className="mt-8 text-xs font-bold text-gold-600">0{i + 1}</p>
                    <h3 className="font-display mt-1 text-2xl text-forest-900">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Shop by occasion */}
      <section className="bg-ivory py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Shop by occasion"
              title="Gifts for every moment that matters."
              action={<ButtonLink href="/catalogue" variant="light" size="sm">View all gifts <ArrowRight className="h-4 w-4" /></ButtonLink>}
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OCCASIONS.map((o, i) => (
              <Reveal key={o.id} delay={(i % 3) * 90}>
                <Link href={`/catalogue?occasion=${o.id}`} className="block active:scale-[0.98] transition-transform">
                  <TiltCard className="group rounded-3xl">
                    <div className="relative h-72 overflow-hidden rounded-3xl bg-sand shadow-soft">
                      <Image src={imgUrl(o.image, 800)} alt={o.title} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory">
                        <div>
                          <h3 className="font-display text-2xl">{o.title}</h3>
                          <p className="mt-1 text-sm text-ivory/75">{o.blurb}</p>
                        </div>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-forest-900 transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Shop by budget */}
      <section className="py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Shop by budget" title="Thoughtful at every price point." body="All prices are indicative per unit before GST, and improve with volume." align="center" />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUDGETS.map((b, i) => {
              const premium = b.id === "above-2500";
              return (
                <Reveal key={b.id} delay={i * 80}>
                  <Link href={`/catalogue?budget=${b.id}`} className="group block">
                    <TiltCard className="rounded-3xl">
                      <div
                        className={
                          premium
                            ? "grain relative h-full rounded-3xl bg-forest p-7 text-ivory shadow-[0_6px_0_0_var(--color-forest-900)] transition-all group-active:translate-y-[5px] group-active:shadow-[0_1px_0_0_var(--color-forest-900)]"
                            : "h-full rounded-3xl border border-line bg-ivory p-7 shadow-[0_6px_0_0_var(--color-line)] transition-all group-active:translate-y-[5px] group-active:shadow-[0_1px_0_0_var(--color-line)]"
                        }
                      >
                        <p className={premium ? "text-xs font-bold uppercase tracking-[0.18em] text-gold" : "text-xs font-bold uppercase tracking-[0.18em] text-gold-600"}>{b.note}</p>
                        <p className={premium ? "font-display mt-10 text-3xl" : "font-display mt-10 text-3xl text-forest-900"}>{b.label}</p>
                        <div className="mt-6 flex items-center justify-between text-sm">
                          <span className={premium ? "text-ivory/70" : "text-muted"}>{budgetCounts[b.id]} curated gifts</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </TiltCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured */}
      <section className="bg-ivory py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Featured collections"
              title="Most-requested by HR & admin teams."
              action={<ButtonLink href="/catalogue" variant="light" size="sm">Full catalogue <ArrowRight className="h-4 w-4" /></ButtonLink>}
            />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 80} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="grain relative overflow-hidden bg-forest py-24 text-ivory">
        <Container>
          <Reveal>
            <SectionHeading light eyebrow="How it works" title="From brief to doorstep in four steps." body="Typical turnaround is 7–15 working days depending on quantity and customisation." />
          </Reveal>
          <ol className="relative grid gap-6 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 md:block" />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <li className="relative">
                  <span className="font-display relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-gold text-xl text-forest-900 shadow-[0_5px_0_0_var(--color-gold-600)]">
                    {i + 1}
                  </span>
                  <h3 className="font-display mt-6 text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/65">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Why GiftFlow */}
      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="sticky top-28">
              <SectionHeading eyebrow="Why GiftFlow" title="Gifting that reflects your brand — without the vendor chaos." body="We combine a curated catalogue with a managed sourcing network. You approve; we coordinate everything else." />
              <div className="relative h-72 overflow-hidden rounded-3xl shadow-lift">
                <Image src={imgUrl("parcel", 1000)} alt="GiftFlow fulfilment" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 100}>
                <TiltCard className="h-full rounded-3xl">
                  <div className="h-full rounded-3xl border border-line bg-ivory p-7 shadow-soft">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold-100 text-gold-600">
                      <Icon name={w.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-5 text-xl text-forest-900">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
