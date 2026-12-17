"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PackageSearch, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";
import { BUDGETS, CATEGORIES, OCCASIONS, PRODUCTS, budgetOf, type BudgetId, type OccasionId } from "@/data/catalog";
import { cn } from "@/lib/utils";

type Custom = "all" | "yes" | "no";
type Sort = "featured" | "price-asc" | "price-desc" | "moq";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 active:translate-y-[2px] active:shadow-none",
        active
          ? "border-forest bg-forest text-ivory shadow-[0_3px_0_0_var(--color-forest-900)]"
          : "border-line bg-ivory text-ink/80 shadow-[0_3px_0_0_var(--color-line)] hover:-translate-y-px hover:text-forest-900",
      )}
    >
      {children}
    </button>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">{title}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function CatalogueBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [showFilters, setShowFilters] = useState(false);

  const category = params.get("category") ?? "all";
  const budget = (params.get("budget") ?? "all") as BudgetId | "all";
  const occasion = (params.get("occasion") ?? "all") as OccasionId | "all";
  const custom = (params.get("custom") ?? "all") as Custom;
  const sort = (params.get("sort") ?? "featured") as Sort;
  const [q, setQ] = useState(params.get("q") ?? "");

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === "all" || value === "" || (key === "sort" && value === "featured")) next.delete(key);
    else next.set(key, value);
    startTransition(() => router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false }));
  };
  const reset = () => {
    setQ("");
    startTransition(() => router.replace(pathname, { scroll: false }));
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (budget === "all" || budgetOf(p) === budget) &&
        (occasion === "all" || p.occasions.includes(occasion)) &&
        (custom === "all" || (custom === "yes" ? p.customisable : !p.customisable)) &&
        (!term || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(term)),
    );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.priceMin - b.priceMin);
    if (sort === "price-desc") sorted.sort((a, b) => b.priceMin - a.priceMin);
    if (sort === "moq") sorted.sort((a, b) => (a.moq ?? 0) - (b.moq ?? 0));
    if (sort === "featured") sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [category, budget, occasion, custom, sort, q]);

  const activeCount = [category, budget, occasion, custom].filter((v) => v !== "all").length + (q ? 1 : 0);

  const filters = (
    <div className="space-y-7">
      <Group title="Category">
        <Chip active={category === "all"} onClick={() => set("category", "all")}>All</Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={category === c} onClick={() => set("category", c)}>{c}</Chip>
        ))}
      </Group>
      <Group title="Budget per gift">
        <Chip active={budget === "all"} onClick={() => set("budget", "all")}>Any</Chip>
        {BUDGETS.map((b) => (
          <Chip key={b.id} active={budget === b.id} onClick={() => set("budget", b.id)}>{b.short}</Chip>
        ))}
      </Group>
      <Group title="Occasion">
        <Chip active={occasion === "all"} onClick={() => set("occasion", "all")}>All</Chip>
        {OCCASIONS.map((o) => (
          <Chip key={o.id} active={occasion === o.id} onClick={() => set("occasion", o.id)}>{o.title}</Chip>
        ))}
      </Group>
      <Group title="Customisation">
        <Chip active={custom === "all"} onClick={() => set("custom", "all")}>Any</Chip>
        <Chip active={custom === "yes"} onClick={() => set("custom", "yes")}>Customisable</Chip>
        <Chip active={custom === "no"} onClick={() => set("custom", "no")}>Standard only</Chip>
      </Group>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-3xl border border-line bg-ivory p-6 shadow-soft">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-display text-xl text-forest-900">Filters</p>
            {activeCount > 0 && (
              <button onClick={reset} className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:text-forest">
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            )}
          </div>
          {filters}
        </div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                set("q", e.target.value);
              }}
              placeholder="Search bottles, hampers, diaries…"
              className="w-full rounded-xl border border-line bg-ivory py-3 pl-11 pr-4 text-sm outline-none transition focus:border-forest/40 focus:ring-4 focus:ring-forest/10"
              aria-label="Search products"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={sort}
              onChange={(e) => set("sort", e.target.value)}
              className="rounded-xl border border-line bg-ivory px-4 py-3 text-sm font-semibold text-forest-900 outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Featured first</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="moq">Lowest MOQ</option>
            </select>
            <Button variant="light" className="lg:hidden" onClick={() => setShowFilters(true)}>
              <SlidersHorizontal className="h-4 w-4" /> Filters{activeCount ? ` (${activeCount})` : ""}
            </Button>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between text-sm text-muted">
          <p>
            Showing <strong className="text-forest-900">{results.length}</strong> of {PRODUCTS.length} products
          </p>
          <p className="hidden text-xs sm:block">Prices are indicative per unit, excl. GST & shipping.</p>
        </div>

        <div className={cn("transition-opacity duration-200", pending && "opacity-60")}>
          {results.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                  <ProductCard product={p} priority={i < 3} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<PackageSearch className="h-6 w-6" />}
              title="No products match these filters"
              body="Try widening your budget or occasion — or tell us what you need and we'll source it for you."
              action={<Button variant="light" onClick={reset}><RotateCcw className="h-4 w-4" /> Clear all filters</Button>}
            />
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <div className={cn("fixed inset-0 z-[60] lg:hidden", showFilters ? "pointer-events-auto" : "pointer-events-none")}>
        <div className={cn("absolute inset-0 bg-forest-900/40 backdrop-blur-sm transition-opacity", showFilters ? "opacity-100" : "opacity-0")} onClick={() => setShowFilters(false)} />
        <div className={cn("absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-cream p-6 transition-transform duration-300", showFilters ? "translate-y-0" : "translate-y-full")}>
          <div className="mb-6 flex items-center justify-between">
            <p className="font-display text-2xl text-forest-900">Filters</p>
            <button onClick={() => setShowFilters(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full bg-sand"><X className="h-5 w-5" /></button>
          </div>
          {filters}
          <div className="mt-8 flex gap-3">
            <Button variant="light" className="flex-1" onClick={reset}>Reset</Button>
            <Button className="flex-1" onClick={() => setShowFilters(false)}>Show {results.length} results</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CatalogueSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
      <div className="skeleton hidden h-[560px] rounded-3xl lg:block" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-3xl border border-line bg-ivory">
            <div className="skeleton aspect-[4/3]" />
            <div className="space-y-3 p-5">
              <div className="skeleton h-5 w-3/4 rounded" />
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-9 w-1/2 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
