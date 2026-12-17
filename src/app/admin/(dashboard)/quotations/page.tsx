"use client";

import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { AdminHeader, Panel, Table, td, th } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { Badge, EmptyState } from "@/components/ui/misc";
import { quoteTotals } from "@/data/admin-demo";
import { useAdmin } from "@/lib/admin-store";
import { formatDate, formatINR } from "@/lib/utils";

export default function QuotationsPage() {
  const { quotations, customerById } = useAdmin();
  return (
    <>
      <AdminHeader title="Quotation management" body="Build itemised quotations with supplier costs, customisation and margin — then print or save as PDF." actions={<ButtonLink href="/admin/quotations/new" size="sm"><Plus className="h-4 w-4" /> Create quotation</ButtonLink>} />
      <Panel bodyClass="p-0">
        {quotations.length ? (
          <Table head={<tr><th className={th}>Quotation</th><th className={th}>Customer</th><th className={th}>Date</th><th className={th}>Items</th><th className={th}>Quote value</th><th className={th}>Est. profit</th><th className={th}>Status</th></tr>}>
            {quotations.map((q) => {
              const t = quoteTotals(q);
              return (
                <tr key={q.id} className="cursor-pointer transition hover:bg-cream/70">
                  <td className={td}><Link href={`/admin/quotations/${q.id}`} className="font-semibold text-forest-900 hover:underline">{q.title}</Link><span className="block font-mono text-[11px] text-muted">{q.id}</span></td>
                  <td className={td}>{customerById(q.customerId)?.company}</td>
                  <td className={`${td} whitespace-nowrap text-muted`}>{formatDate(q.date)}</td>
                  <td className={`${td} tabular-nums`}>{q.items.length}</td>
                  <td className={`${td} font-semibold tabular-nums`}>{formatINR(t.subtotal + q.deliveryCharge)}</td>
                  <td className={`${td} tabular-nums text-success`}>{formatINR(t.profit)} <span className="text-xs text-muted">({t.marginPct.toFixed(1)}%)</span></td>
                  <td className={td}><Badge tone={q.status === "Accepted" ? "success" : q.status === "Sent" ? "forest" : q.status === "Draft" ? "gold" : "neutral"}>{q.status}</Badge></td>
                </tr>
              );
            })}
          </Table>
        ) : (
          <div className="p-6"><EmptyState icon={<FileText className="h-6 w-6" />} title="No quotations yet" body="Create your first quotation from an enquiry." /></div>
        )}
      </Panel>
    </>
  );
}
