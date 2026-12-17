"use client";

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A pure-CSS 3D gift box. Drag to rotate; it idles with a slow sway.
 * `branded` swaps the plain kraft carton for a forest-green box with
 * gold ribbon, logo and a personalised note.
 */
function Face({ style, children, className }: { style: CSSProperties; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("face overflow-hidden rounded-[3px] border", className)} style={style}>
      {children}
    </div>
  );
}

export function GiftBox3D({
  branded,
  size = 220,
  recipient = "Priya",
  className,
}: {
  branded: boolean;
  size?: number;
  recipient?: string;
  className?: string;
}) {
  const w = size, d = size, h = Math.round(size * 0.68);
  const [rot, setRot] = useState({ x: -22, y: -32 });
  const drag = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    setDragging(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    setRot({ x: Math.max(-70, Math.min(10, drag.current.rx - dy * 0.4)), y: drag.current.ry + dx * 0.5 });
  };
  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const kraft = "linear-gradient(135deg,#d2b083 0%,#c39c6b 55%,#b78e5e 100%)";
  const forest = "linear-gradient(135deg,#27483a 0%,#1f3a2e 55%,#183025 100%)";
  const bg = branded ? forest : kraft;
  const border = branded ? "rgba(184,149,90,.35)" : "rgba(120,86,48,.25)";
  const shade = (k: number) => ({ background: bg, borderColor: border, filter: `brightness(${k})` }) as CSSProperties;

  const ribbonV = <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-600 via-[#d8b878] to-gold-600 transition-all duration-700" style={{ width: branded ? 26 : 0 }} />;
  const ribbonH = <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-gradient-to-b from-gold-600 via-[#d8b878] to-gold-600 transition-all duration-700" style={{ height: branded ? 26 : 0 }} />;
  const lidBand = <div className="absolute inset-x-0 top-0 border-b transition-colors duration-700" style={{ height: h * 0.22, borderColor: branded ? "rgba(0,0,0,.25)" : "rgba(80,55,25,.25)", background: "rgba(0,0,0,.06)" }} />;

  return (
    <div
      className={cn("scene relative grid touch-none select-none place-items-center", dragging ? "cursor-grabbing" : "cursor-grab", className)}
      style={{ width: size * 1.8, height: size * 1.6 }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label={branded ? "Branded GiftFlow corporate gift box" : "Plain standard gift box"}
    >
      {/* floor shadow */}
      <div className="absolute bottom-[14%] h-8 rounded-[50%] bg-forest-900/25 blur-xl" style={{ width: size * 1.2 }} />
      <div className={cn(!dragging && "animate-float")} style={{ transformStyle: "preserve-3d" }}>
        <div className="box3d" style={{ width: w, height: h, transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`, transition: dragging ? "none" : undefined }}>
          {/* front */}
          <Face style={{ ...shade(1), width: w, height: h, transform: `translateZ(${d / 2}px)` }}>
            {lidBand}
            {ribbonV}
            <div className={cn("absolute inset-0 flex flex-col items-center justify-end pb-5 transition-opacity duration-700", branded ? "opacity-100" : "opacity-0")}>
              <span className="rounded-md bg-forest-900/70 px-3 py-1 font-display text-[15px] font-semibold tracking-tight text-ivory ring-1 ring-gold/40" style={{ marginLeft: 70 }}>
                Gift<span className="text-gold">Flow</span>
              </span>
            </div>
            <div className={cn("absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7a5a35] transition-opacity duration-700", branded ? "opacity-0" : "opacity-70")}>This side up ↑</div>
          </Face>
          {/* back */}
          <Face style={{ ...shade(0.82), width: w, height: h, transform: `rotateY(180deg) translateZ(${d / 2}px)` }}>{lidBand}{ribbonV}</Face>
          {/* right */}
          <Face style={{ ...shade(0.88), width: d, height: h, left: (w - d) / 2, transform: `rotateY(90deg) translateZ(${w / 2}px)` }}>
            {lidBand}
            {ribbonV}
            <div className={cn("absolute bottom-4 left-4 right-4 rounded bg-ivory p-2 text-[9px] leading-tight text-forest-900 shadow transition-all duration-700", branded ? "opacity-100" : "translate-y-3 opacity-0")} style={{ width: d * 0.38 }}>
              <p className="font-display text-[11px] font-semibold">Welcome, {recipient}!</p>
              <p className="mt-0.5 text-[8px] text-muted">Thrilled to have you on the team.</p>
            </div>
          </Face>
          {/* left */}
          <Face style={{ ...shade(0.76), width: d, height: h, left: (w - d) / 2, transform: `rotateY(-90deg) translateZ(${w / 2}px)` }}>{lidBand}{ribbonV}</Face>
          {/* bottom */}
          <Face style={{ ...shade(0.6), width: w, height: d, top: (h - d) / 2, transform: `rotateX(-90deg) translateZ(${h / 2}px)` }} />
          {/* top (lid) */}
          <div
            className="face overflow-visible rounded-[4px] border"
            style={{ background: `linear-gradient(rgba(255,255,255,.1),rgba(255,255,255,.1)), ${bg}`, borderColor: border, width: w + 8, height: d + 8, left: -4, top: (h - d) / 2 - 4, transform: `rotateX(90deg) translateZ(${h / 2 + 1}px)`, transformStyle: "preserve-3d", backfaceVisibility: "visible" }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[4px]">
              {ribbonV}
              {ribbonH}
            </div>
            {/* standing bow */}
            <div className="absolute left-1/2 top-1/2 transition-all duration-700" style={{ transformStyle: "preserve-3d", transform: `translate(-50%,-50%) scale(${branded ? 1 : 0})` }}>
              {[0, 90].map((r) => (
                <div key={r} className="absolute" style={{ transformStyle: "preserve-3d", transform: `rotateZ(${r}deg)` }}>
                  {[-1, 1].map((s) => (
                    <div
                      key={s}
                      className="absolute rounded-[50%] border-[7px] border-[#c9a66a]"
                      style={{ width: 46, height: 34, left: s < 0 ? -46 : 0, top: -34, transformOrigin: "bottom center", transform: `rotateX(-90deg) rotateY(${s * 25}deg)`, boxShadow: "inset 0 0 6px rgba(0,0,0,.25)" }}
                    />
                  ))}
                </div>
              ))}
              <div className="absolute -left-[11px] -top-[11px] h-[22px] w-[22px] rounded-full bg-gradient-to-br from-[#e2c48a] to-gold-600 shadow" style={{ transform: "translateZ(6px)" }} />
            </div>
            {/* tape on plain box */}
            <div className={cn("absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 bg-[#e6d3b2]/70 transition-opacity duration-700", branded ? "opacity-0" : "opacity-100")} />
          </div>
        </div>
      </div>
    </div>
  );
}
