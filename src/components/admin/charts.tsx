"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** Single-series vertical bar chart with hover tooltip. Values in ₹. */
export function BarChart({ data, format, height = 220 }: { data: { label: string; value: number; note?: string }[]; format: (n: number) => string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);
  const ticks = [0, 0.5, 1].map((t) => t * max);
  return (
    <div className="relative" style={{ height: height + 28 }}>
      {/* gridlines */}
      <div className="absolute inset-x-0 top-0" style={{ height }}>
        {ticks.map((t) => (
          <div key={t} className="absolute inset-x-0 flex items-center gap-2" style={{ bottom: `${(t / max) * 100}%` }}>
            <span className="w-14 shrink-0 text-right text-[10px] tabular-nums text-muted">{format(t)}</span>
            <span className="h-px flex-1 bg-line" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-16 right-0 flex items-end gap-3" style={{ height: height + 28 }}>
        {data.map((d, i) => (
          <div
            key={d.label}
            className="relative flex h-full flex-1 cursor-default flex-col items-center justify-end"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            {hover === i && (
              <div className="pointer-events-none absolute z-10 -translate-y-2 whitespace-nowrap rounded-lg bg-charcoal px-3 py-2 text-xs text-ivory shadow-lift" style={{ bottom: `calc(${(d.value / max) * height}px + 34px)` }}>
                <p className="font-semibold">{d.label}</p>
                <p className="tabular-nums">{format(d.value)}</p>
                {d.note && <p className="text-ivory/60">{d.note}</p>}
              </div>
            )}
            <div
              className={cn("w-full max-w-12 rounded-t-[4px] transition-all duration-500", hover === i ? "bg-forest" : "bg-forest/80")}
              style={{ height: `${(d.value / max) * height}px`, minHeight: d.value ? 2 : 0 }}
            />
            <span className="mt-2 h-5 text-[11px] font-medium text-muted">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Horizontal single-series bars (e.g. orders per stage). */
export function HBarList({ data, format = String }: { data: { label: string; value: number }[]; format?: (n: number) => string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.label} className="group grid grid-cols-[150px_1fr_36px] items-center gap-3 text-sm" title={`${d.label}: ${format(d.value)}`}>
          <span className="truncate text-[13px] text-ink/80">{d.label}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-sand">
            <span className="block h-full rounded-full bg-forest/80 transition-all duration-700 group-hover:bg-forest" style={{ width: `${(d.value / max) * 100}%` }} />
          </span>
          <span className="text-right text-[13px] font-semibold tabular-nums text-forest-900">{format(d.value)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Validated 4-slot categorical palette for cost breakdowns (on #fbf9f4). */
export const COST_COLORS = ["#1f7a52", "#c9861f", "#3f74b8", "#c4553c"];

/** One stacked 100% bar with 2px surface gaps, legend and hover. */
export function StackedBar({ parts, format }: { parts: { label: string; value: number }[]; format: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  return (
    <div>
      <div className="flex h-9 gap-[2px] overflow-hidden rounded-[6px]">
        {parts.map((p, i) => (
          <div
            key={p.label}
            className="relative transition-opacity"
            style={{ width: `${(p.value / total) * 100}%`, background: COST_COLORS[i], opacity: hover === null || hover === i ? 1 : 0.45 }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            title={`${p.label}: ${format(p.value)} (${((p.value / total) * 100).toFixed(1)}%)`}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {parts.map((p, i) => (
          <li key={p.label} className="flex items-center gap-2 text-[13px]" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <span className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: COST_COLORS[i] }} />
            <span className="text-ink/80">{p.label}</span>
            <span className="ml-auto font-semibold tabular-nums text-forest-900">{format(p.value)}</span>
            <span className="w-12 text-right text-xs tabular-nums text-muted">{((p.value / total) * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
