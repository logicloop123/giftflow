"use client";

import Link from "next/link";
import { ArrowRight, FileText, Inbox, IndianRupee, PackageCheck, Plus, Truck } from "lucide-react";
import { BarChart, HBarList } from "@/components/admin/charts";
import { AdminHeader, Panel, StageBadge, StatCard, Table, td, th } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/misc";
import { ORDER_STAGES } from "@/data/admin-demo";
import { useAdmin, useMetrics } from "@/lib/admin-store";
import { formatDate, formatINR, formatINRCompact } from "@/lib/utils";

const MONTHS = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];

export default function OverviewPage() {
  const { orders, enquiries, websiteEnquiries, customerById } = useAdmin();
  const m = useMetrics();

  const byMonth = MONTHS.map((mo) => {
    const list = orders.filter((o) => o.orderDate.startsWith(mo));
    return {
      label: new Date(`${mo}-01`).toLocaleDateString("en-IN", { month: "short" }),
      value: list.reduce((s, o) => s + o.value, 0),
      note: `${list.length} order${list.length === 1 ? "" : "s"}`,
    };
  });
  const byStage = ORDER_STAGES.map((s) => ({ label: s, value: orders.filter((o) => o.stage === s).length }));

  const recent = [
    ...websiteEnquiries.map((e) => ({ id: e.id, company: e.company, occasion: e.occasion, units: e.units, date: e.createdAt, status: e.status, web: true })),
    ...enquiries.map((e) => ({ id: e.id, company: customerById(e.customerId)?.company ?? "—", occasion: e.occasion, units: e.units, date: e.date, status: e.status, web: false })),
  ].slice(0, 7);

  return (
    <>
      <AdminHeader
        title="Welcome back."
        body="Here's how GiftFlow is performing across enquiries, quotations and fulfilment."
        actions={<ButtonLink href="/admin/quotations/new" size="sm"><Plus className="h-4 w-4" /> New quotation</ButtonLink>}
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total enquiries" value={String(m.totalEnquiries)} sub={websiteEnquiries.length ? `${websiteEnquiries.length} from website (this browser)` : "Last 30 days"} icon={<Inbox className="h-4 w-4" />} />
        <StatCard label="Active quotations" value={String(m.activeQuotations)} sub="Draft or awaiting reply" icon={<FileText className="h-4 w-4" />} />
        <StatCard label="Confirmed orders" value={String(m.confirmedOrders)} sub="Payment received onwards" icon={<PackageCheck className="h-4 w-4" />} />
        <StatCard label="Pending deliveries" value={String(m.pendingDeliveries)} sub="Confirmed, not yet delivered" icon={<Truck className="h-4 w-4" />} />
        <StatCard accent label="Estimated revenue" value={formatINRCompact(m.revenue)} sub={`+ ${formatINRCompact(m.pipeline)} in pipeline`} icon={<IndianRupee className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Order value by month" action={<span className="text-xs text-muted">All orders, excl. GST</span>}>
          <BarChart data={byMonth} format={formatINRCompact} />
        </Panel>
        <Panel title="Order pipeline" action={<Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:text-forest">Open board <ArrowRight className="h-3.5 w-3.5" /></Link>}>
          <HBarList data={byStage} />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Recent enquiries" bodyClass="p-0">
          <Table head={<tr><th className={th}>Company</th><th className={th}>Occasion</th><th className={th}>Units</th><th className={th}>Date</th><th className={th}>Status</th></tr>}>
            {recent.map((e) => (
              <tr key={e.id} className="transition hover:bg-cream/70">
                <td className={td}>
                  <p className="font-semibold text-forest-900">{e.company}</p>
                  {e.web && <Badge tone="gold" className="mt-1">Website · demo</Badge>}
                </td>
                <td className={td}>{e.occasion}</td>
                <td className={`${td} tabular-nums`}>{e.units || "—"}</td>
                <td className={`${td} whitespace-nowrap text-muted`}>{formatDate(e.date)}</td>
                <td className={td}><Badge tone={e.status === "New" ? "gold" : e.status === "Quoted" ? "forest" : e.status === "Closed" ? "success" : "neutral"}>{e.status}</Badge></td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Upcoming deliveries" bodyClass="p-0">
          <Table head={<tr><th className={th}>Order</th><th className={th}>Stage</th><th className={th}>Due</th><th className={th}>Value</th></tr>}>
            {orders
              .filter((o) => o.stage !== "Delivered")
              .sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate))
              .slice(0, 6)
              .map((o) => (
                <tr key={o.id} className="transition hover:bg-cream/70">
                  <td className={td}>
                    <p className="font-semibold text-forest-900">{o.title}</p>
                    <p className="text-xs text-muted">{customerById(o.customerId)?.company}</p>
                  </td>
                  <td className={td}><StageBadge stage={o.stage} /></td>
                  <td className={`${td} whitespace-nowrap text-muted`}>{formatDate(o.deliveryDate)}</td>
                  <td className={`${td} font-semibold tabular-nums`}>{formatINR(o.value)}</td>
                </tr>
              ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}
