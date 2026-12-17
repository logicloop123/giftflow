"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Logo } from "@/components/ui/misc";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/custom-gifting", label: "Custom Gifting" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenFor((typeof v === "function" ? v(open) : v) ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-line/80 bg-cream/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[74px] items-center justify-between">
        <Link href="/" aria-label="GiftFlow home" className="transition-transform active:scale-95">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-line/70 bg-ivory/70 p-1 shadow-soft lg:flex">
          {NAV.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all active:scale-95",
                  active ? "bg-forest text-ivory shadow-[0_2px_0_0_var(--color-forest-900)]" : "text-ink/75 hover:bg-sand hover:text-forest-900",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/quote" size="sm" variant="primary">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ivory text-forest shadow-[0_3px_0_0_var(--color-line)] transition active:translate-y-[3px] active:shadow-none lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {/* Mobile drawer */}
      <div className={cn("grid overflow-hidden transition-all duration-300 lg:hidden", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0">
          <Container className="space-y-1 border-t border-line bg-cream pb-6 pt-3">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn("block rounded-xl px-4 py-3 text-[15px] font-semibold", pathname.startsWith(n.href) ? "bg-forest text-ivory" : "text-ink hover:bg-sand")}
              >
                {n.label}
              </Link>
            ))}
            <ButtonLink href="/quote" className="mt-3 w-full">
              Request a Corporate Quote <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Container>
        </div>
      </div>
    </header>
  );
}
