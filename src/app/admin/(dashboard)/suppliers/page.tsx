"use client";

import { useState } from "react";
import { Clock, Mail, Pencil, Phone, Plus, Star } from "lucide-react";
import { AdminHeader, Modal, Panel, Table, td, th } from "@/components/admin/ui";
import { Button, IconButton } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/form";
import { Badge } from "@/components/ui/misc";
import type { Supplier, SupplierStatus } from "@/data/admin-demo";
import type { Category } from "@/data/catalog";
import { useAdmin } from "@/lib/admin-store";
import { uid } from "@/lib/utils";

const STATUSES: SupplierStatus[] = ["Active", "Onboarding", "Paused"];
const tone = (s: SupplierStatus) => (s === "Active" ? "success" : s === "Onboarding" ? "gold" : "neutral");

export default function SuppliersPage() {
  const { suppliers, categories, saveSupplier } = useAdmin();
  const [filter, setFilter] = useState<SupplierStatus | "all">("all");
  const [editing, setEditing] = useState<Supplier | null>(null);
  const list = suppliers.filter((s) => filter === "all" || s.status === filter);

  return (
    <>
      <AdminHeader
        title="Supplier management"
        body="Manufacturers, wholesalers and customisation partners in the GiftFlow network."
        actions={
          <Button size="sm" onClick={() => setEditing({ id: "", name: "", city: "", category: categories[0] as Category, contactName: "", phone: "", email: "", wholesaleNote: "", moq: 50, leadTimeDays: 10, status: "Onboarding", rating: 4 })}>
            <Plus className="h-4 w-4" /> Add supplier
          </Button>
        }
      />
      <div className="mb-5 flex flex-wrap gap-2">
        {(["all", ...STATUSES] as const).map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={filter === s ? "rounded-full bg-forest px-4 py-1.5 text-sm font-semibold text-ivory shadow-[0_3px_0_0_var(--color-forest-900)] transition active:translate-y-[2px] active:shadow-none" : "rounded-full border border-line bg-ivory px-4 py-1.5 text-sm font-semibold text-ink/70 shadow-[0_3px_0_0_var(--color-line)] transition active:translate-y-[2px] active:shadow-none"}>
            {s === "all" ? `All (${suppliers.length})` : `${s} (${suppliers.filter((x) => x.status === s).length})`}
          </button>
        ))}
      </div>
      <Panel bodyClass="p-0">
        <Table head={<tr><th className={th}>Supplier</th><th className={th}>Category</th><th className={th}>Contact</th><th className={th}>Wholesale pricing</th><th className={th}>MOQ</th><th className={th}>Lead time</th><th className={th}>Status</th><th className={th} /></tr>}>
          {list.map((s) => (
            <tr key={s.id} className="transition hover:bg-cream/70">
              <td className={td}>
                <p className="font-semibold text-forest-900">{s.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted">{s.city} · <Star className="h-3 w-3 fill-gold text-gold" /> {s.rating.toFixed(1)}</p>
              </td>
              <td className={`${td} text-muted`}>{s.category}</td>
              <td className={td}>
                <p className="font-medium">{s.contactName}</p>
                <p className="flex items-center gap-1 text-xs text-muted"><Phone className="h-3 w-3" /> {s.phone}</p>
                <p className="flex items-center gap-1 text-xs text-muted"><Mail className="h-3 w-3" /> {s.email}</p>
              </td>
              <td className={`${td} whitespace-nowrap font-semibold`}>{s.wholesaleNote}</td>
              <td className={`${td} tabular-nums`}>{s.moq}</td>
              <td className={`${td} whitespace-nowrap`}><span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-muted" /> {s.leadTimeDays} days</span></td>
              <td className={td}>
                <select
                  value={s.status}
                  onChange={(e) => saveSupplier({ ...s, status: e.target.value as SupplierStatus })}
                  className="sr-only"
                  id={`st-${s.id}`}
                  aria-label={`Status for ${s.name}`}
                >
                  {STATUSES.map((x) => <option key={x}>{x}</option>)}
                </select>
                <button onClick={() => saveSupplier({ ...s, status: STATUSES[(STATUSES.indexOf(s.status) + 1) % 3] })} title="Click to change status" className="transition active:scale-90">
                  <Badge tone={tone(s.status)}>{s.status}</Badge>
                </button>
              </td>
              <td className={td}><IconButton aria-label={`Edit ${s.name}`} onClick={() => setEditing(s)}><Pencil className="h-4 w-4" /></IconButton></td>
            </tr>
          ))}
        </Table>
      </Panel>

      {editing && (
        <SupplierForm supplier={editing} categories={categories} onClose={() => setEditing(null)} onSave={(s) => { saveSupplier(s); setEditing(null); }} />
      )}
    </>
  );
}

function SupplierForm({ supplier, categories, onClose, onSave }: { supplier: Supplier; categories: string[]; onClose: () => void; onSave: (s: Supplier) => void }) {
  const [s, setS] = useState(supplier);
  const [err, setErr] = useState<Record<string, string>>({});
  const set = <K extends keyof Supplier>(k: K, v: Supplier[K]) => setS((x) => ({ ...x, [k]: v }));
  return (
    <Modal open onClose={onClose} title={supplier.id ? `Edit ${supplier.name}` : "Add supplier"} wide>
      <form
        noValidate
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          const x: Record<string, string> = {};
          if (s.name.trim().length < 2) x.name = "Supplier name is required.";
          if (s.contactName.trim().length < 2) x.contactName = "Contact person is required.";
          if (s.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) x.email = "Enter a valid email.";
          if (!(s.moq > 0)) x.moq = "MOQ must be at least 1.";
          setErr(x);
          if (!Object.keys(x).length) onSave({ ...s, id: s.id || uid("SUP") });
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Supplier name" htmlFor="sn" required error={err.name}><Input id="sn" value={s.name} onChange={(e) => set("name", e.target.value)} /></Field>
          <Field label="City" htmlFor="sc"><Input id="sc" value={s.city} onChange={(e) => set("city", e.target.value)} /></Field>
          <Field label="Product category" htmlFor="scat"><Select id="scat" value={s.category} onChange={(e) => set("category", e.target.value as Category)}>{categories.map((c) => <option key={c}>{c}</option>)}</Select></Field>
          <Field label="Status" htmlFor="sst"><Select id="sst" value={s.status} onChange={(e) => set("status", e.target.value as SupplierStatus)}>{STATUSES.map((x) => <option key={x}>{x}</option>)}</Select></Field>
          <Field label="Contact person" htmlFor="scp" required error={err.contactName}><Input id="scp" value={s.contactName} onChange={(e) => set("contactName", e.target.value)} /></Field>
          <Field label="Phone" htmlFor="sph"><Input id="sph" value={s.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
          <Field label="Email" htmlFor="sem" error={err.email} className="sm:col-span-2"><Input id="sem" type="email" value={s.email} onChange={(e) => set("email", e.target.value)} /></Field>
          <Field label="Wholesale pricing" htmlFor="swp" hint="e.g. ₹265 – ₹410 / unit"><Input id="swp" value={s.wholesaleNote} onChange={(e) => set("wholesaleNote", e.target.value)} /></Field>
          <Field label="Minimum order quantity" htmlFor="smoq" error={err.moq}><Input id="smoq" type="number" value={s.moq} onChange={(e) => set("moq", Number(e.target.value))} /></Field>
          <Field label="Lead time (days)" htmlFor="slt"><Input id="slt" type="number" value={s.leadTimeDays} onChange={(e) => set("leadTimeDays", Number(e.target.value))} /></Field>
        </div>
        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Button type="button" variant="light" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save supplier</Button>
        </div>
      </form>
    </Modal>
  );
}
