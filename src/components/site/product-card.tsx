import Image from "next/image";
import { Check, Package } from "lucide-react";
import type { Product } from "@/data/catalog";
import { imgUrl } from "@/data/images";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/misc";
import { TiltCard } from "@/components/ui/motion";
import { priceRange } from "@/lib/utils";

export function ProductCard({ product: p, priority }: { product: Product; priority?: boolean }) {
  return (
    <TiltCard max={5} className="group h-full rounded-3xl hover:shadow-lift">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ivory shadow-soft">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <Image
            src={imgUrl(p.image, 700)}
            alt={p.name}
            fill
            priority={priority}
            sizes="(min-width:1280px) 25vw, (min-width:768px) 40vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <Badge tone="dark">{p.category}</Badge>
            {p.badge && <Badge tone="gold" className="bg-gold-100/95">{p.badge}</Badge>}
          </div>
        </div>
        <div className="tilt-pop flex flex-1 flex-col p-5" style={{ transform: "translateZ(0)" }}>
          <h3 className="font-display text-[19px] leading-snug text-forest-900">{p.name}</h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{p.description}</p>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] font-medium text-ink/80">
            <span className="inline-flex items-center gap-1.5">
              {p.customisable ? <Check className="h-3.5 w-3.5 text-success" /> : <span className="h-1.5 w-1.5 rounded-full bg-muted/50" />}
              {p.customisable ? "Customisable" : "Standard only"}
            </span>
            {p.moq && (
              <span className="inline-flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5 text-gold-600" /> MOQ {p.moq} units
              </span>
            )}
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Indicative / unit</p>
              <p className="mt-0.5 text-[15px] font-bold text-forest-900">{priceRange(p.priceMin, p.priceMax)}</p>
            </div>
            <ButtonLink href={`/quote?product=${p.id}`} size="sm" variant="light" aria-label={`Request quote for ${p.name}`}>
              Request Quote
            </ButtonLink>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
