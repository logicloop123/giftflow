import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: "neutral" | "forest" | "gold" | "success" | "warning" | "danger" | "dark";
  className?: string;
  children: ReactNode;
}) {
  const tones = {
    neutral: "bg-sand text-ink border-line",
    forest: "bg-forest-50 text-forest border-forest/15",
    gold: "bg-gold-100 text-gold-600 border-gold/30",
    success: "bg-[#e5f0e8] text-success border-success/20",
    warning: "bg-[#f6ebd9] text-warning border-warning/20",
    danger: "bg-[#f5e3e0] text-danger border-danger/20",
    dark: "bg-forest-900/80 text-ivory border-white/10 backdrop-blur",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}

export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={cn("inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]", light ? "text-gold-100" : "text-gold-600", className)}>
      <span className={cn("h-px w-6", light ? "bg-gold-100/60" : "bg-gold")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  light,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className={cn("mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between", align === "center" && "items-center text-center md:flex-col md:items-center")}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 className={cn("font-display mt-4 text-4xl leading-[1.08] md:text-5xl", light ? "text-ivory" : "text-forest-900")}>{title}</h2>
        {body && <p className={cn("mt-4 text-[15px] leading-relaxed", light ? "text-ivory/70" : "text-muted")}>{body}</p>}
      </div>
      {action}
    </div>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>;
}

export function EmptyState({ icon, title, body, action }: { icon: ReactNode; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-ivory/60 px-6 py-16 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-forest-50 text-forest">{icon}</div>
      <h3 className="font-display text-xl text-forest-900">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <rect x="1" y="1" width="30" height="30" rx="9" fill={light ? "#fbf9f4" : "#1f3a2e"} />
        <path d="M8 14h16v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V14Z" fill="none" stroke="#b8955a" strokeWidth="1.8" />
        <path d="M7 10.5h18v3.5H7z" fill="none" stroke="#b8955a" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 10.5V26" stroke="#b8955a" strokeWidth="1.8" />
        <path d="M16 10.5c-1.5-3.5-5.5-4-5.5-1.5 0 1.5 2.5 1.5 5.5 1.5Zm0 0c1.5-3.5 5.5-4 5.5-1.5 0 1.5-2.5 1.5-5.5 1.5Z" fill="none" stroke="#b8955a" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className={cn("font-display text-[22px] font-semibold tracking-tight", light ? "text-ivory" : "text-forest-900")}>
        Gift<span className="text-gold">Flow</span>
      </span>
    </span>
  );
}
