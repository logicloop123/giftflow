"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OrderStage } from "@/data/admin-demo";
import { ORDER_STAGES } from "@/data/admin-demo";
import { Badge } from "@/components/ui/misc";

export function AdminHeader({ title, body, actions }: { title: string; body?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-display text-3xl text-forest-900 md:text-4xl">{title}</h1>
        {body && <p className="mt-1.5 text-sm text-muted">{body}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Panel({ title, action, className, children, bodyClass }: { title?: string; action?: ReactNode; className?: string; children: ReactNode; bodyClass?: string }) {
  return (
    <section className={cn("rounded-2xl border border-line bg-ivory shadow-soft", className)}>
      {title && (
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-lg text-forest-900">{title}</h2>
          {action}
        </div>
      )}
      <div className={cn("p-5", bodyClass)}>{children}</div>
    </section>
  );
}

export function StatCard({ label, value, sub, icon, accent }: { label: string; value: string; sub?: string; icon: ReactNode; accent?: boolean }) {
  return (
    <div
      className={cn(
        "group rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1",
        accent ? "grain border-forest bg-forest text-ivory shadow-[0_6px_0_0_var(--color-forest-900)]" : "border-line bg-ivory shadow-[0_5px_0_0_var(--color-line)]",
      )}
    >
      <div className="flex items-center justify-between">
        <p className={cn("text-[12px] font-semibold", accent ? "text-ivory/70" : "text-muted")}>{label}</p>
        <span className={cn("grid h-9 w-9 place-items-center rounded-xl transition-transform group-hover:rotate-6", accent ? "bg-gold text-forest-900" : "bg-forest-50 text-forest")}>{icon}</span>
      </div>
      <p className={cn("font-display mt-4 text-3xl", accent ? "text-ivory" : "text-forest-900")}>{value}</p>
      {sub && <p className={cn("mt-1 text-xs", accent ? "text-ivory/60" : "text-muted")}>{sub}</p>}
    </div>
  );
}

export const th = "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.12em] text-muted whitespace-nowrap";
export const td = "px-4 py-3.5 text-sm text-ink align-middle";

export function Table({ head, children, className }: { head: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full min-w-[640px] border-collapse">
        <thead className="border-b border-line bg-cream/60">{head}</thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

export function StageBadge({ stage }: { stage: OrderStage }) {
  const i = ORDER_STAGES.indexOf(stage);
  const tone = stage === "Delivered" ? "success" : i >= 4 ? "forest" : i >= 3 ? "gold" : "neutral";
  return <Badge tone={tone}>{stage}</Badge>;
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6" role="dialog" aria-modal aria-label={title}>
      <div className="absolute inset-0 animate-[fade-up_.2s_ease] bg-forest-900/45 backdrop-blur-sm" onClick={onClose} />
      <div className={cn("relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-cream shadow-lift animate-fade-up sm:rounded-3xl", wide ? "max-w-3xl" : "max-w-xl")}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-cream/95 px-6 py-4 backdrop-blur">
          <h2 className="font-display text-xl text-forest-900">{title}</h2>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-sand transition active:scale-90" aria-label="Close"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
