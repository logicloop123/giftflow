"use client";

import { useState } from "react";
import { ArrowRight, CalendarDays, Columns3, List, PackageCheck } from "lucide-react";
import { AdminHeader, Panel, Table, td, th } from "@/components/admin/ui";
import { ORDER_STAGES, type Order, type OrderStage } from "@/data/admin-demo";
import { useAdmin } from "@/lib/admin-store";
import { cn, formatDate, formatINR, formatINRCompact } from "@/lib/utils";

export default function OrdersPage() {
  const { orders, advanceOrder, setOrderStage, customerById } = useAdmin();
  const [view, setView] = useState<"board" | "list">("board");
  const [flash, setFlash] = useState<string | null>(null);

  const advance = (id: string) => {
    advanceOrder(id);
    setFlash(id);
    setTimeout(() => setFlash(null), 700);
  };

  return (
    <>
      <AdminHeader
        title="Order management"
        body="Track every order from enquiry to doorstep. Move orders forward as each stage completes."
        actions={
          <div className="inline-flex rounded-xl border border-line bg-ivory p-1">
            {([["board", Columns3, "Board"], ["list", List, "List"]] as const).map(([v, I, l]) => (
              <button key={v} onClick={() => setView(v)} className={cn("inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition active:scale-95", view === v ? "bg-forest text-ivory" : "text-ink/70")}>
                <I className="h-4 w-4" /> {l}
              </button>
            ))}
          </div>
        }
      />

      {view === "board" ? (
        <div className="-mx-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8">
          <div className="grid min-w-[1680px] grid-cols-8 gap-4">
            {ORDER_STAGES.map((stage, si) => {
              const list = orders.filter((o) => o.stage === stage);
              return (
                <div key={stage} className="flex flex-col rounded-2xl bg-sand/60 p-3">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <p className="text-[12px] font-bold text-forest-900"><span className="mr-1.5 text-gold-600">{si + 1}</span>{stage}</p>
                    <span className="rounded-full bg-ivory px-2 py-0.5 text-[11px] font-bold text-muted">{list.length}</span>
                  </div>
                  <p className="mb-3 px-1 text-[11px] tabular-nums text-muted">{formatINRCompact(list.reduce((s, o) => s + o.value, 0))}</p>
                  <div className="space-y-3">
                    {list.map((o) => <OrderCard key={o.id} o={o} company={customerById(o.customerId)?.company ?? ""} onAdvance={() => advance(o.id)} flash={flash === o.id} />)}
                    {!list.length && <p className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-xs text-muted">No orders</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <Panel bodyClass="p-0">
          <Table head={<tr><th className={th}>Order</th><th className={th}>Customer</th><th className={th}>Units</th><th className={th}>Delivery due</th><th className={th}>Value</th><th className={th}>Stage</th></tr>}>
            {orders.map((o) => (
              <tr key={o.id} className="transition hover:bg-cream/70">
                <td className={td}><p className="font-semibold text-forest-900">{o.title}</p><p className="font-mono text-[11px] text-muted">{o.id}</p></td>
                <td className={td}>{customerById(o.customerId)?.company}</td>
                <td className={`${td} tabular-nums`}>{o.units}</td>
                <td className={`${td} whitespace-nowrap text-muted`}>{formatDate(o.deliveryDate)}</td>
                <td className={`${td} font-semibold tabular-nums`}>{formatINR(o.value)}</td>
                <td className={td}>
                  <select value={o.stage} onChange={(e) => setOrderStage(o.id, e.target.value as OrderStage)} className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs font-semibold text-forest-900" aria-label={`Stage for ${o.id}`}>
                    {ORDER_STAGES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </Table>
        </Panel>
      )}
    </>
  );
}

function OrderCard({ o, company, onAdvance, flash }: { o: Order; company: string; onAdvance: () => void; flash: boolean }) {
  const i = ORDER_STAGES.indexOf(o.stage);
  const done = o.stage === "Delivered";
  return (
    <div className={cn("rounded-xl border border-line bg-ivory p-3.5 shadow-[0_3px_0_0_var(--color-line)] transition-all duration-300 hover:-translate-y-0.5", flash && "animate-fade-up ring-2 ring-gold")}>
      <p className="font-mono text-[10px] text-muted">{o.id}</p>
      <p className="mt-1 text-[13px] font-semibold leading-snug text-forest-900">{o.title}</p>
      <p className="mt-0.5 truncate text-[11px] text-muted">{company}</p>
      <div className="mt-3 flex items-center justify-between text-[11px]">
        <span className="font-semibold tabular-nums">{formatINRCompact(o.value)}</span>
        <span className="inline-flex items-center gap-1 text-muted"><CalendarDays className="h-3 w-3" /> {new Date(o.deliveryDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
      </div>
      <div className="mt-3 flex gap-0.5">
        {ORDER_STAGES.map((s, j) => <span key={s} className={cn("h-1 flex-1 rounded-full", j <= i ? "bg-forest" : "bg-line")} />)}
      </div>
      {done ? (
        <p className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-success"><PackageCheck className="h-3.5 w-3.5" /> Completed</p>
      ) : (
        <button onClick={onAdvance} className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-lg bg-forest py-1.5 text-[11px] font-semibold text-ivory shadow-[0_3px_0_0_var(--color-forest-900)] transition-all hover:-translate-y-px active:translate-y-[3px] active:shadow-none">
          Move to {ORDER_STAGES[i + 1]} <ArrowRight className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}

