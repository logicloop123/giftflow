"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ClipboardList, Factory, FileText, FlaskConical, IndianRupee, LayoutDashboard, LogOut, Menu, Package, RotateCcw, Truck, Users, X,
} from "lucide-react";
import { Logo } from "@/components/ui/misc";
import { useAdmin } from "@/lib/admin-store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/suppliers", label: "Suppliers", icon: Factory },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/quotations", label: "Quotations", icon: FileText },
  { href: "/admin/orders", label: "Orders", icon: Truck },
  { href: "/admin/finance", label: "Finance", icon: IndianRupee },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { resetDemo, ready } = useAdmin();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean) => setOpenFor(v ? pathname : null);

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
  }

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-6 py-6">
        <Logo light />
        <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5 text-ivory/70" /></button>
      </div>
      <p className="px-6 pb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-ivory/35">Operations</p>
      <nav className="flex-1 space-y-1 px-3">
        {NAV.map(({ href, label, icon: I }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all active:scale-[0.97]",
              isActive(href) ? "bg-gold text-forest-900 shadow-[0_3px_0_0_var(--color-gold-600)]" : "text-ivory/70 hover:bg-white/5 hover:text-ivory",
            )}
          >
            <I className="h-[18px] w-[18px]" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="m-3 rounded-2xl bg-white/5 p-4 text-xs text-ivory/60 ring-1 ring-white/10">
        <p className="flex items-center gap-2 font-semibold text-gold"><FlaskConical className="h-4 w-4" /> Demonstration data</p>
        <p className="mt-1.5 leading-relaxed">Fictional companies and figures. Changes are saved in this browser only.</p>
        <button onClick={() => confirm("Reset all demo data to its original state?") && resetDemo()} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-ivory/80 hover:text-ivory">
          <RotateCcw className="h-3.5 w-3.5" /> Reset demo data
        </button>
      </div>
      <button onClick={logout} className="mx-3 mb-5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ivory/60 transition hover:bg-white/5 hover:text-ivory">
        <LogOut className="h-[18px] w-[18px]" /> Sign out
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="no-print grain sticky top-0 hidden h-screen bg-forest-900 lg:block">{sidebar}</aside>

      {/* mobile */}
      <div className={cn("no-print fixed inset-0 z-50 lg:hidden", open ? "" : "pointer-events-none")}>
        <div className={cn("absolute inset-0 bg-black/40 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
        <aside className={cn("absolute inset-y-0 left-0 w-72 bg-forest-900 transition-transform duration-300", open ? "translate-x-0" : "-translate-x-full")}>{sidebar}</aside>
      </div>

      <div className="min-w-0">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-cream/85 px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-ivory lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
            <span className="hidden items-center gap-2 rounded-full border border-gold/30 bg-gold-100/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-600 sm:inline-flex">
              <ClipboardList className="h-3.5 w-3.5" /> Internal · Demo mode
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" className="text-muted hover:text-forest">View website ↗</Link>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-xs font-bold text-gold">GF</span>
          </div>
        </header>
        <main className="p-5 md:p-8">
          {ready ? children : (
            <div className="space-y-6">
              <div className="skeleton h-10 w-64 rounded-xl" />
              <div className="grid gap-5 md:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-32 rounded-2xl" />)}</div>
              <div className="skeleton h-80 rounded-2xl" />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
