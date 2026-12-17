"use client";

import { useState } from "react";
import { Building, ChevronRight, Globe, Inbox, Mail, MapPin, Phone, Search } from "lucide-react";
import { AdminHeader, Panel, StageBadge, Table, td, th } from "@/components/admin/ui";
import { Input } from "@/components/ui/form";
import { Badge, EmptyState } from "@/components/ui/misc";
import { useAdmin } from "@/lib/admin-store";
import { cn, formatDate, formatINR } from "@/lib/utils";

export default function CustomersPage() {
  const { customers, orders, enquiries, websiteEnquiries } = useAdmin();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(customers[0]?.id ?? null);
  const list = customers.filter((c) => `${c.company} ${c.contactName} ${c.industry} ${c.city}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <AdminHeader title="Customer management" body="Company profiles with contacts, enquiries and complete order history." />

      <div className="relative mb-5 max-w-md">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search company, contact, industry…" className="pl-10" />
      </div>

      <div className="space-y-3">
        {list.map((c) => {
          const cOrders = orders.filter((o) => o.customerId === c.id);
          const cEnq = enquiries.filter((e) => e.customerId === c.id);
          const lifetime = cOrders.reduce((s, o) => s + o.value, 0);
          const isOpen = open === c.id;
          return (
            <div key={c.id} className={cn("overflow-hidden rounded-2xl border bg-ivory transition-all", isOpen ? "border-forest/30 shadow-lift" : "border-line shadow-soft")}>
              <button onClick={() => setOpen(isOpen ? null : c.id)} className="flex w-full items-center gap-4 p-5 text-left transition active:scale-[0.995]" aria-expanded={isOpen}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest font-display text-lg text-gold">{c.company[0]}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-forest-900">{c.company}</span>
                  <span className="block text-xs text-muted">{c.industry} · {c.city}</span>
                </span>
                <span className="hidden text-right sm:block">
                  <span className="block text-sm font-semibold tabular-nums text-forest-900">{formatINR(lifetime)}</span>
                  <span className="block text-xs text-muted">{cOrders.length} orders · {cEnq.length} enquiries</span>
                </span>
                <ChevronRight className={cn("h-5 w-5 text-muted transition-transform", isOpen && "rotate-90")} />
              </button>
              {isOpen && (
                <div className="grid animate-fade-up gap-5 border-t border-line p-5 lg:grid-cols-[260px_1fr]">
                  <div className="space-y-3 rounded-xl bg-cream/70 p-4 text-sm">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Contact person</p>
                    <p className="font-semibold text-forest-900">{c.contactName}<span className="block text-xs font-normal text-muted">{c.designation}</span></p>
                    <p className="flex items-center gap-2 text-muted"><Mail className="h-4 w-4" /> {c.email}</p>
                    <p className="flex items-center gap-2 text-muted"><Phone className="h-4 w-4" /> {c.phone}</p>
                    <p className="flex items-center gap-2 text-muted"><MapPin className="h-4 w-4" /> {c.city}</p>
                    <p className="flex items-center gap-2 text-muted"><Building className="h-4 w-4" /> Customer since {formatDate(c.since)}</p>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Previous enquiries</p>
                      {cEnq.length ? (
                        <div className="flex flex-wrap gap-2">
                          {cEnq.map((e) => (
                            <span key={e.id} className="rounded-xl border border-line bg-cream/60 px-3 py-2 text-xs">
                              <strong className="text-forest-900">{e.occasion}</strong> · {e.units} units · {e.budget} · {formatDate(e.date)} <Badge className="ml-1">{e.status}</Badge>
                            </span>
                          ))}
                        </div>
                      ) : <p className="text-sm text-muted">No open enquiries.</p>}
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Order history</p>
                      <div className="overflow-hidden rounded-xl border border-line">
                        <Table head={<tr><th className={th}>Order</th><th className={th}>Units</th><th className={th}>Date</th><th className={th}>Stage</th><th className={th}>Value</th></tr>}>
                          {cOrders.map((o) => (
                            <tr key={o.id}>
                              <td className={td}><span className="font-semibold text-forest-900">{o.title}</span><span className="block font-mono text-[11px] text-muted">{o.id}</span></td>
                              <td className={`${td} tabular-nums`}>{o.units}</td>
                              <td className={`${td} whitespace-nowrap text-muted`}>{formatDate(o.orderDate)}</td>
                              <td className={td}><StageBadge stage={o.stage} /></td>
                              <td className={`${td} font-semibold tabular-nums`}>{formatINR(o.value)}</td>
                            </tr>
                          ))}
                        </Table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {!list.length && <EmptyState icon={<Search className="h-6 w-6" />} title="No customers match" body="Try another search term." />}
      </div>

      <Panel title="Website enquiries" className="mt-8" action={<Badge tone="gold"><Globe className="h-3 w-3" /> From quote & contact forms</Badge>} bodyClass="p-0">
        {websiteEnquiries.length ? (
          <Table head={<tr><th className={th}>Reference</th><th className={th}>Company / contact</th><th className={th}>Requirement</th><th className={th}>Received</th></tr>}>
            {websiteEnquiries.map((e) => (
              <tr key={e.id}>
                <td className={`${td} font-mono text-xs`}>{e.id}</td>
                <td className={td}><p className="font-semibold text-forest-900">{e.company}</p><p className="text-xs text-muted">{e.contact} · {e.email} · {e.phone}</p></td>
                <td className={td}>
                  <p>{e.occasion}{e.units ? ` · ${e.units} units` : ""}{e.budget ? ` · ${e.budget}` : ""}</p>
                  <p className="line-clamp-1 text-xs text-muted">{e.giftType}{e.customisation ? ` · ${e.customisation}` : ""}{e.notes ? ` · ${e.notes}` : ""}</p>
                </td>
                <td className={`${td} whitespace-nowrap text-muted`}>{formatDate(e.createdAt)}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <div className="p-5"><EmptyState icon={<Inbox className="h-6 w-6" />} title="No website enquiries yet" body="Submit the public quote form on this device and it will appear here instantly (demo mode stores it in this browser)." /></div>
        )}
      </Panel>
    </>
  );
}
