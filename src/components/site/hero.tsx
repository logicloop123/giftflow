import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/misc";
import { TiltCard } from "@/components/ui/motion";
import { imgUrl, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

const tiles: { key: ImageKey; label: string; className: string; delay: string }[] = [
  { key: "twineBoxes", label: "Client hampers", className: "col-span-3 row-span-4", delay: "0s" },
  { key: "bottleGreen", label: "Engraved bottles", className: "col-span-2 row-span-3", delay: "-2s" },
  { key: "flatlayDark", label: "Welcome kits", className: "col-span-2 row-span-3", delay: "-4s" },
  { key: "notebookPen", label: "Diaries & stationery", className: "col-span-3 row-span-2", delay: "-1s" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-10 md:pt-16">
      {/* soft background ornament */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-gold-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] rounded-full bg-forest-50 blur-3xl" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-fade-up">
          <Eyebrow>Corporate Gifting, Simplified.</Eyebrow>
          <h1 className="font-display mt-6 text-[44px] leading-[1.02] text-forest-900 sm:text-6xl xl:text-[76px]">
            Make Every Corporate Gift <em className="font-normal italic text-gold-600">Meaningful.</em>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
            From employee welcome kits to premium client appreciation hampers, GiftFlow makes corporate gifting effortless.
            Discover, customise and deliver gifts that leave a lasting impression.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/catalogue" size="lg">
              Explore Collections <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/quote" size="lg" variant="light">
              Request a Corporate Quote
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-ink/75">
            {["Orders from 10 units", "Logo & name personalisation", "Pan-India delivery"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-forest text-ivory"><Check className="h-3 w-3" /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="grid h-[460px] grid-cols-5 grid-rows-6 gap-4 md:h-[540px]">
            {tiles.map((t, i) => (
              <TiltCard key={t.key} max={9} className={cn("rounded-3xl shadow-lift", t.className)}>
                <div className="relative h-full w-full overflow-hidden rounded-3xl bg-sand">
                  <Image src={imgUrl(t.key, 800)} alt={t.label} fill priority={i < 2} sizes="(min-width:1024px) 30vw, 60vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-semibold text-forest-900 backdrop-blur">
                    {t.label}
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
          {/* floating chip */}
          <div className="absolute -left-6 bottom-10 hidden animate-float rounded-2xl border border-line bg-ivory/95 p-4 shadow-lift backdrop-blur md:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-600">Budgets from</p>
            <p className="font-display text-2xl text-forest-900">₹99 <span className="text-sm text-muted">/ gift</span></p>
          </div>
        </div>
      </Container>
    </section>
  );
}
