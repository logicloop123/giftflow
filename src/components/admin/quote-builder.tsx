"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, Pencil, Plus, Printer, Save, Trash } from "lucide-react";
import Link from "next/link";
import { AdminHeader, Panel } from "@/components/admin/ui";
import { Button, IconButton } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { Logo } from "@/components/ui/misc";
import { quoteTotals, unitPrice, type Quotation, type QuoteItem } from "@/data/admin-demo";
import { CONTACT } from "@/data/company";
import { useAdmin } from "@/lib/admin-store";
import { cn, formatDate, formatINR } from "@/lib/utils";

const num = "w-full rounded-lg border border-line bg-white px-2.5 py-2 text-sm tabular-nums outline-none focus:border-forest/40 focus:ring-2 focus:ring-forest/10";

export function QuoteBuilder({ initial, isNew }: { initial: Quotation; isNew?: boolean }) {
  const { products, customers, saveQuotation, customerById } = useAdmin();
  const router = useRouter();
  const [q, setQ] = useState<Quotation>(initial);
  const [mode, setMode] = useState<"edit" | "preview">(isNew ? "edit" : "preview");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const t = quoteTotals(q);
  const customer = customerById(q.customerId);

  const setItem = (i: number, patch: Partial<QuoteItem>) => setQ((x) => ({ ...x, items: x.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) }));
  const addItem = () => {
    const p = products[0];
    setQ((x) => ({ ...x, items: [...x.items, { productId: p.id, name: p.name, qty: p.moq ?? 50, supplierCost: Math.round(p.priceMin * 0.65), customisationCost: 0, marginPct: 30 }] }));
  };

  function save() {
    if (!q.title.trim()) return setError("Give the quotation a title.");
    if (!q.items.length) return setError("Add at least one product.");
    if (q.items.some((i) => i.qty < 1 || i.supplierCost <= 0)) return setError("Every line needs a quantity and supplier cost above 0.");
    setError("");
    saveQuotation(q);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
    if (isNew) router.replace(`/admin/quotations/${q.id}`);
  }

  return (
    <>
      <div className="no-print">
        <Link href="/admin/quotations" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-forest"><ArrowLeft className="h-4 w-4" /> All quotations</Link>
        <AdminHeader
          title={isNew ? "Create quotation" : q.title}
          body={`${q.id} · ${customer?.company ?? ""}`}
          actions={
            <>
              <div className="inline-flex rounded-xl border border-line bg-ivory p-1">
                {(["edit", "preview"] as const).map((m) => (
                  <button key={m} onClick={() => setMode(m)} className={cn("inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition active:scale-95", mode === m ? "bg-forest text-ivory" : "text-ink/70")}>
                    {m === "edit" ? <Pencil className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />} {m === "edit" ? "Edit" : "Preview"}
                  </button>
                ))}
              </div>
              <Button size="sm" variant="light" onClick={() => { setMode("preview"); setTimeout(() => window.print(), 150); }}><Printer className="h-4 w-4" /> Print / PDF</Button>
              <Button size="sm" onClick={save}><Save className="h-4 w-4" /> {saved ? "Saved ✓" : "Save"}</Button>
            </>
          }
        />
        {error && <p role="alert" className="mb-5 rounded-xl bg-[#f5e3e0] px-4 py-3 text-sm text-danger">{error}</p>}
      </div>

      {mode === "edit" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="min-w-0 space-y-6">
            <Panel title="Details">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Title" htmlFor="qt"><Input id="qt" value={q.title} onChange={(e) => setQ({ ...q, title: e.target.value })} /></Field>
                <Field label="Customer" htmlFor="qc"><Select id="qc" value={q.customerId} onChange={(e) => setQ({ ...q, customerId: e.target.value })}>{customers.map((c) => <option key={c.id} value={c.id}>{c.company}</option>)}</Select></Field>
                <Field label="Valid till" htmlFor="qv"><Input id="qv" type="date" value={q.validTill} onChange={(e) => setQ({ ...q, validTill: e.target.value })} /></Field>
                <Field label="Status" htmlFor="qs"><Select id="qs" value={q.status} onChange={(e) => setQ({ ...q, status: e.target.value as Quotation["status"] })}>{["Draft", "Sent", "Accepted", "Expired"].map((s) => <option key={s}>{s}</option>)}</Select></Field>
              </div>
            </Panel>

            <Panel title="Line items" action={<Button size="sm" variant="light" onClick={addItem}><Plus className="h-4 w-4" /> Add product</Button>} bodyClass="p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-sm">
                  <thead className="border-b border-line bg-cream/60 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                    <tr>
                      <th className="px-4 py-3 text-left">Product</th><th className="px-2 py-3 text-left">Qty</th><th className="px-2 py-3 text-left">Supplier cost / unit</th>
                      <th className="px-2 py-3 text-left">Custom. / unit</th><th className="px-2 py-3 text-left">Margin %</th><th className="px-2 py-3 text-right">Sell / unit</th><th className="px-2 py-3 text-right">Line total</th><th className="px-4 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {q.items.map((it, i) => (
                      <tr key={i}>
                        <td className="px-4 py-3">
                          <select className={num} value={it.productId} onChange={(e) => { const p = products.find((x) => x.id === e.target.value)!; setItem(i, { productId: p.id, name: p.name, supplierCost: Math.round(p.priceMin * 0.65) }); }}>
                            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                          </select>
                        </td>
                        <td className="w-24 px-2 py-3"><input type="number" min={1} className={num} value={it.qty} onChange={(e) => setItem(i, { qty: Number(e.target.value) })} /></td>
                        <td className="w-32 px-2 py-3"><input type="number" min={0} className={num} value={it.supplierCost} onChange={(e) => setItem(i, { supplierCost: Number(e.target.value) })} /></td>
                        <td className="w-28 px-2 py-3"><input type="number" min={0} className={num} value={it.customisationCost} onChange={(e) => setItem(i, { customisationCost: Number(e.target.value) })} /></td>
                        <td className="w-24 px-2 py-3"><input type="number" min={0} max={200} className={num} value={it.marginPct} onChange={(e) => setItem(i, { marginPct: Number(e.target.value) })} /></td>
                        <td className="px-2 py-3 text-right font-semibold tabular-nums">{formatINR(unitPrice(it))}</td>
                        <td className="px-2 py-3 text-right font-semibold tabular-nums text-forest-900">{formatINR(unitPrice(it) * it.qty)}</td>
                        <td className="px-4 py-3 text-right"><IconButton aria-label="Remove line" className="text-danger" onClick={() => setQ({ ...q, items: q.items.filter((_, j) => j !== i) })}><Trash className="h-4 w-4" /></IconButton></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!q.items.length && <p className="p-6 text-center text-sm text-muted">No items yet — add a product to start pricing.</p>}
              </div>
            </Panel>

            <Panel title="Terms & notes">
              <div className="grid gap-5 md:grid-cols-[200px_1fr]">
                <Field label="Delivery charge (₹)" htmlFor="qd"><Input id="qd" type="number" min={0} value={q.deliveryCharge} onChange={(e) => setQ({ ...q, deliveryCharge: Number(e.target.value) })} /></Field>
                <Field label="Notes for customer" htmlFor="qn"><Textarea id="qn" value={q.notes} onChange={(e) => setQ({ ...q, notes: e.target.value })} className="min-h-20" /></Field>
              </div>
            </Panel>
          </div>

          <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
            <div className="grain rounded-2xl bg-forest p-6 text-ivory shadow-[0_6px_0_0_var(--color-forest-900)]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Live profitability</p>
              <dl className="mt-5 space-y-3 text-sm">
                <Row k="Total cost (supplier + custom.)" v={formatINR(t.cost)} />
                <Row k="Selling subtotal" v={formatINR(t.subtotal)} />
                <Row k="Delivery (pass-through)" v={formatINR(q.deliveryCharge)} />
                <div className="border-t border-white/15 pt-3"><Row k="Estimated profit" v={formatINR(t.profit)} big /></div>
              </dl>
              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-xs text-ivory/60"><span>Gross margin</span><span className="font-semibold text-gold">{t.marginPct.toFixed(1)}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, t.marginPct) * 2)}%` }} /></div>
                <p className="mt-2 text-[11px] text-ivory/50">Target band: 25–35% on corporate orders.</p>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-ivory p-5 text-sm">
              <Row k="GST @ 18%" v={formatINR(t.gst)} />
              <div className="mt-2 border-t border-line pt-2"><Row k="Customer pays" v={formatINR(t.grandTotal)} big dark /></div>
            </div>
          </aside>
        </div>
      ) : (
        <PrintableQuote q={q} />
      )}
    </>
  );

  function Row({ k, v, big, dark }: { k: string; v: string; big?: boolean; dark?: boolean }) {
    return (
      <div className="flex items-center justify-between gap-3">
        <dt className={dark ? "text-muted" : "text-ivory/65"}>{k}</dt>
        <dd className={cn("font-semibold tabular-nums", big && "font-display text-xl", dark && "text-forest-900")}>{v}</dd>
      </div>
    );
  }
}

function PrintableQuote({ q }: { q: Quotation }) {
  const { customerById } = useAdmin();
  const c = customerById(q.customerId);
  const t = quoteTotals(q);
  return (
    <div className="print-area mx-auto max-w-4xl rounded-2xl border border-line bg-white p-8 shadow-soft md:p-12">
      <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 sm:flex-row">
        <div>
          <Logo />
          <p className="mt-3 text-xs leading-relaxed text-muted">Corporate Gifting, Simplified.<br />{CONTACT.salesEmail} · {CONTACT.phone}</p>
        </div>
        <div className="sm:text-right">
          <p className="font-display text-3xl text-forest-900">Quotation</p>
          <p className="mt-1 font-mono text-sm">{q.id}</p>
          <p className="mt-2 text-xs text-muted">Date: {formatDate(q.date)}<br />Valid till: {formatDate(q.validTill)}</p>
        </div>
      </div>
      <div className="grid gap-6 py-8 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-600">Prepared for</p>
          <p className="mt-2 font-semibold text-forest-900">{c?.company}</p>
          <p className="text-sm text-muted">{c?.contactName}, {c?.designation}<br />{c?.city}</p>
        </div>
        <div className="sm:text-right">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-600">Requirement</p>
          <p className="mt-2 font-semibold text-forest-900">{q.title}</p>
        </div>
      </div>
      <table className="w-full text-sm">
        <thead className="border-y border-line bg-cream/60 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
          <tr><th className="px-3 py-3 text-left">#</th><th className="px-3 py-3 text-left">Item</th><th className="px-3 py-3 text-right">Qty</th><th className="px-3 py-3 text-right">Unit price</th><th className="px-3 py-3 text-right">Amount</th></tr>
        </thead>
        <tbody className="divide-y divide-line">
          {q.items.map((it, i) => (
            <tr key={i}>
              <td className="px-3 py-3 text-muted">{i + 1}</td>
              <td className="px-3 py-3"><p className="font-semibold text-forest-900">{it.name}</p>{it.customisationCost > 0 && <p className="text-xs text-muted">Includes branding / personalisation</p>}</td>
              <td className="px-3 py-3 text-right tabular-nums">{it.qty.toLocaleString("en-IN")}</td>
              <td className="px-3 py-3 text-right tabular-nums">{formatINR(unitPrice(it))}</td>
              <td className="px-3 py-3 text-right font-semibold tabular-nums">{formatINR(unitPrice(it) * it.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ml-auto mt-6 max-w-xs space-y-2 text-sm">
        <div className="flex justify-between"><span className="text-muted">Subtotal</span><span className="tabular-nums">{formatINR(t.subtotal)}</span></div>
        <div className="flex justify-between"><span className="text-muted">Packaging & delivery</span><span className="tabular-nums">{formatINR(q.deliveryCharge)}</span></div>
        <div className="flex justify-between"><span className="text-muted">GST (18%)</span><span className="tabular-nums">{formatINR(t.gst)}</span></div>
        <div className="flex justify-between border-t border-forest pt-3 font-display text-xl text-forest-900"><span>Total</span><span className="tabular-nums">{formatINR(t.grandTotal)}</span></div>
      </div>
      {q.notes && <p className="mt-8 rounded-xl bg-cream/70 p-4 text-sm text-ink/80"><strong>Notes:</strong> {q.notes}</p>}
      <div className="mt-10 border-t border-line pt-6 text-xs leading-relaxed text-muted">
        <p className="font-semibold text-ink">Terms</p>
        <p>50% advance on confirmation, balance before dispatch. Prices valid until the date above and subject to final artwork approval. Delivery timelines start after artwork approval and advance payment.</p>
        <p className="mt-3 italic">Demonstration document generated by the GiftFlow prototype — not a commercial offer.</p>
      </div>
    </div>
  );
}
