"use client";

import { useState } from "react";
import { ArrowRight, Check, Hand } from "lucide-react";
import { GiftBox3D } from "@/components/site/gift-box-3d";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const UPGRADES = [
  "Rigid box in your brand colour",
  "Gold-foil logo on the lid face",
  "Satin ribbon & hand-tied bow",
  "Personalised note for each recipient",
];

/** Interactive before/after: a plain carton becomes a branded corporate gift box. */
export function BoxTransformer() {
  const [branded, setBranded] = useState(false);
  const [name, setName] = useState("Priya");

  return (
    <div className="grain relative overflow-hidden rounded-[2rem] bg-forest-900 text-ivory">
      <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative grid items-center gap-6 p-8 md:p-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">See the transformation</p>
          <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">From a standard box to a branded experience.</h2>
          <p className="mt-4 max-w-md text-ivory/65">Flip the switch to see how GiftFlow turns everyday packaging into a gift that carries your brand. Drag the box to look around it.</p>

          {/* Segmented toggle */}
          <div className="mt-8 inline-flex rounded-2xl bg-white/5 p-1.5 ring-1 ring-white/10" role="tablist" aria-label="Box style">
            {[{ v: false, l: "Standard box" }, { v: true, l: "GiftFlow branded" }].map((o) => (
              <button
                key={o.l}
                role="tab"
                aria-selected={branded === o.v}
                onClick={() => setBranded(o.v)}
                className={cn(
                  "rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95",
                  branded === o.v ? "bg-gold text-forest-900 shadow-[0_4px_0_0_var(--color-gold-600)]" : "text-ivory/70 hover:text-ivory",
                )}
              >
                {o.l}
              </button>
            ))}
          </div>

          <label className="mt-6 block max-w-xs">
            <span className="text-xs font-semibold text-ivory/60">Recipient name on the note</span>
            <input
              value={name}
              maxLength={14}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold/60"
            />
          </label>

          <ul className="mt-8 space-y-3">
            {UPGRADES.map((u, i) => (
              <li
                key={u}
                className={cn("flex items-center gap-3 text-sm transition-all duration-500", branded ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-40")}
                style={{ transitionDelay: branded ? `${i * 120}ms` : "0ms" }}
              >
                <span className={cn("grid h-6 w-6 place-items-center rounded-full transition-colors", branded ? "bg-gold text-forest-900" : "bg-white/10 text-ivory/50")}>
                  <Check className="h-3.5 w-3.5" />
                </span>
                {u}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <ButtonLink href="/quote?type=custom-box" variant="gold" size="lg">Build Your Custom Gift Box <ArrowRight className="h-4 w-4" /></ButtonLink>
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <GiftBox3D branded={branded} recipient={name || "Your team"} size={230} className="max-w-full" />
          <p className="mt-2 inline-flex items-center gap-2 text-xs text-ivory/50"><Hand className="h-3.5 w-3.5" /> Drag to rotate</p>
        </div>
      </div>
    </div>
  );
}
