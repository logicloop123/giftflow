"use client";

import { Coins, Factory, IndianRupee, Palette, Truck } from "lucide-react";
import { StackedBar } from "@/components/admin/charts";
import { AdminHeader, Panel, StatCard, Table, td, th } from "@/components/admin/ui";
import { useAdmin, useMetrics } from "@/lib/admin-store";
import { formatINR, formatINRCompact } from "@/lib/utils";

export default function FinancePage() {
  const { customerById } = useAdmin();
  const m = useMetrics();
  const marginPct = m.revenue ? (m.contribution / m.revenue) * 100 : 0;

  const parts = [
    { label: "Gross contribution", value: Math.max(0, m.contribution) },
    { label: "Product procurement", value: m.costs.procurement },
    { label: "Delivery", value: m.costs.delivery },
    { label: "Customisation", value: m.costs.customisation },
  ];

  return (
    <>
      <AdminHeader title="Financial overview" body="Estimated economics of confirmed orders (payment received onwards). Figures exclude GST and overheads." />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Estimated order value" value={formatINRCompact(m.revenue)} sub={`${m.confirmedOrders} confirmed orders`} icon={<IndianRupee className="h-4 w-4" />} />
        <StatCard label="Procurement costs" value={formatINRCompact(m.costs.procurement)} sub={`${((m.costs.procurement / (m.revenue || 1)) * 100).toFixed(1)}% of value`} icon={<Factory className="h-4 w-4" />} />
        <StatCard label="Customisation expenses" value={formatINRCompact(m.costs.customisation)} sub={`${((m.costs.customisation / (m.revenue || 1)) * 100).toFixed(1)}% of value`} icon={<Palette className="h-4 w-4" />} />
        <StatCard label="Delivery expenses" value={formatINRCompact(m.costs.delivery)} sub={`${((m.costs.delivery / (m.revenue || 1)) * 100).toFixed(1)}% of value`} icon={<Truck className="h-4 w-4" />} />
        <StatCard accent label="Gross contribution" value={formatINRCompact(m.contribution)} sub={`${marginPct.toFixed(1)}% contribution margin`} icon={<Coins className="h-4 w-4" />} />
      </div>

      <Panel title="Where each rupee of order value goes" className="mt-6">
        <StackedBar parts={parts} format={formatINR} />
      </Panel>

      <Panel title="Order-level contribution" className="mt-6" bodyClass="p-0">
        <Table head={<tr><th className={th}>Order</th><th className={th}>Value</th><th className={th}>Procurement</th><th className={th}>Customisation</th><th className={th}>Delivery</th><th className={th}>Contribution</th><th className={th}>Margin</th></tr>}>
          {m.confirmed.map((o) => {
            const c = o.value - o.procurement - o.customisation - o.delivery;
            const pct = (c / o.value) * 100;
            return (
              <tr key={o.id} className="transition hover:bg-cream/70">
                <td className={td}><p className="font-semibold text-forest-900">{o.title}</p><p className="text-xs text-muted">{customerById(o.customerId)?.company}</p></td>
                <td className={`${td} font-semibold tabular-nums`}>{formatINR(o.value)}</td>
                <td className={`${td} tabular-nums`}>{formatINR(o.procurement)}</td>
                <td className={`${td} tabular-nums`}>{formatINR(o.customisation)}</td>
                <td className={`${td} tabular-nums`}>{formatINR(o.delivery)}</td>
                <td className={`${td} font-semibold tabular-nums text-forest-900`}>{formatINR(c)}</td>
                <td className={td}>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full bg-forest" style={{ width: `${Math.min(100, pct * 2)}%` }} /></span>
                    <span className="text-xs font-semibold tabular-nums">{pct.toFixed(1)}%</span>
                  </div>
                </td>
              </tr>
            );
          })}
          <tr className="bg-cream/70 font-semibold">
            <td className={td}>Total</td>
            <td className={`${td} tabular-nums`}>{formatINR(m.revenue)}</td>
            <td className={`${td} tabular-nums`}>{formatINR(m.costs.procurement)}</td>
            <td className={`${td} tabular-nums`}>{formatINR(m.costs.customisation)}</td>
            <td className={`${td} tabular-nums`}>{formatINR(m.costs.delivery)}</td>
            <td className={`${td} tabular-nums`}>{formatINR(m.contribution)}</td>
            <td className={`${td} tabular-nums`}>{marginPct.toFixed(1)}%</td>
          </tr>
        </Table>
      </Panel>
    </>
  );
}
