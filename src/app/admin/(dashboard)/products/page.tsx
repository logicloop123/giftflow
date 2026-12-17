"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Check, PackageSearch, Pencil, Plus, Search, Tags, Trash, X } from "lucide-react";
import { AdminHeader, Modal, Panel, Table, td, th } from "@/components/admin/ui";
import { Button, IconButton } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { Badge, EmptyState } from "@/components/ui/misc";
import { OCCASIONS, type Category, type Product } from "@/data/catalog";
import { IMG, imgUrl, type ImageKey } from "@/data/images";
import { useAdmin } from "@/lib/admin-store";
import { priceRange, uid } from "@/lib/utils";

const blank = (category: string): Product => ({
  id: "", name: "", category: category as Category, description: "", priceMin: 0, priceMax: 0, moq: 50,
  customisable: true, customisation: "", occasions: [], image: "kraftBoxes",
});

export default function ProductsPage() {
  const { products, categories, saveProduct, deleteProduct, addCategory, removeCategory } = useAdmin();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [editing, setEditing] = useState<Product | null>(null);
  const [newCat, setNewCat] = useState("");

  const list = useMemo(
    () => products.filter((p) => (cat === "all" || p.category === cat) && `${p.name} ${p.id}`.toLowerCase().includes(q.toLowerCase())),
    [products, cat, q],
  );

  return (
    <>
      <AdminHeader
        title="Product management"
        body={`${products.length} products across ${categories.length} categories. Changes here are demo-only and don't alter the public catalogue.`}
        actions={<Button size="sm" onClick={() => setEditing(blank(categories[0]))}><Plus className="h-4 w-4" /> Add product</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <Panel bodyClass="p-0">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or SKU" className="py-2.5 pl-10" />
            </div>
            <Select value={cat} onChange={(e) => setCat(e.target.value)} className="py-2.5 sm:w-60">
              <option value="all">All categories</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </Select>
          </div>
          {list.length ? (
            <Table head={<tr><th className={th}>Product</th><th className={th}>Category</th><th className={th}>Indicative price</th><th className={th}>MOQ</th><th className={th}>Custom</th><th className={th} /></tr>}>
              {list.map((p) => (
                <tr key={p.id} className="transition hover:bg-cream/70">
                  <td className={td}>
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-sand"><Image src={imgUrl(p.image, 120)} alt="" fill sizes="44px" className="object-cover" /></div>
                      <div>
                        <p className="font-semibold text-forest-900">{p.name}</p>
                        <p className="font-mono text-[11px] text-muted">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className={`${td} text-muted`}>{p.category}</td>
                  <td className={`${td} whitespace-nowrap font-semibold tabular-nums`}>{priceRange(p.priceMin, p.priceMax)}</td>
                  <td className={`${td} tabular-nums`}>{p.moq ?? "—"}</td>
                  <td className={td}>{p.customisable ? <Check className="h-4 w-4 text-success" /> : <X className="h-4 w-4 text-muted" />}</td>
                  <td className={`${td} text-right`}>
                    <div className="flex justify-end gap-2">
                      <IconButton aria-label={`Edit ${p.name}`} onClick={() => setEditing(p)}><Pencil className="h-4 w-4" /></IconButton>
                      <IconButton aria-label={`Delete ${p.name}`} onClick={() => confirm(`Delete "${p.name}"?`) && deleteProduct(p.id)} className="text-danger"><Trash className="h-4 w-4" /></IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          ) : (
            <div className="p-6"><EmptyState icon={<PackageSearch className="h-6 w-6" />} title="No products found" body="Try a different search or category." /></div>
          )}
        </Panel>

        <Panel title="Categories" action={<Tags className="h-4 w-4 text-gold-600" />}>
          <ul className="space-y-2">
            {categories.map((c) => {
              const n = products.filter((p) => p.category === c).length;
              return (
                <li key={c} className="flex items-center justify-between rounded-xl border border-line bg-cream/60 px-3 py-2.5 text-sm">
                  <span className="font-semibold text-forest-900">{c}</span>
                  <span className="flex items-center gap-2">
                    <Badge>{n}</Badge>
                    <button disabled={n > 0} title={n > 0 ? "Move or delete its products first" : "Remove category"} onClick={() => removeCategory(c)} className="text-muted hover:text-danger disabled:cursor-not-allowed disabled:opacity-30" aria-label={`Remove ${c}`}>
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (newCat.trim().length > 1) addCategory(newCat.trim());
              setNewCat("");
            }}
          >
            <Input value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="New category" className="py-2.5" />
            <Button type="submit" size="sm"><Plus className="h-4 w-4" /></Button>
          </form>
        </Panel>
      </div>

      {editing && (
        <ProductForm
          product={editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onSave={(p) => {
            saveProduct(p);
            setEditing(null);
          }}
        />
      )}
    </>
  );
}

function ProductForm({ product, categories, onClose, onSave }: { product: Product; categories: string[]; onClose: () => void; onSave: (p: Product) => void }) {
  const [p, setP] = useState<Product>(product);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = <K extends keyof Product>(k: K, v: Product[K]) => setP((x) => ({ ...x, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (p.name.trim().length < 3) err.name = "Name is required.";
    if (p.description.trim().length < 10) err.description = "Add a short description (10+ characters).";
    if (!(p.priceMin > 0)) err.priceMin = "Enter a selling price above 0.";
    if (p.priceMax && p.priceMax < p.priceMin) err.priceMax = "Max must be ≥ min.";
    setErrors(err);
    if (Object.keys(err).length) return;
    onSave({ ...p, id: p.id || uid("SKU"), priceMax: p.priceMax || p.priceMin });
  }

  return (
    <Modal open onClose={onClose} title={product.id ? `Edit ${product.name}` : "Add product"} wide>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product name" htmlFor="pname" required error={errors.name} className="sm:col-span-2"><Input id="pname" value={p.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} /></Field>
          <Field label="Category" htmlFor="pcat"><Select id="pcat" value={p.category} onChange={(e) => set("category", e.target.value as Category)}>{categories.map((c) => <option key={c}>{c}</option>)}</Select></Field>
          <Field label="Image" htmlFor="pimg"><Select id="pimg" value={p.image} onChange={(e) => set("image", e.target.value as ImageKey)}>{Object.keys(IMG).map((k) => <option key={k}>{k}</option>)}</Select></Field>
          <Field label="Selling price from (₹)" htmlFor="pmin" required error={errors.priceMin}><Input id="pmin" type="number" min={0} value={p.priceMin || ""} onChange={(e) => set("priceMin", Number(e.target.value))} aria-invalid={!!errors.priceMin} /></Field>
          <Field label="Selling price to (₹)" htmlFor="pmax" error={errors.priceMax}><Input id="pmax" type="number" min={0} value={p.priceMax || ""} onChange={(e) => set("priceMax", Number(e.target.value))} /></Field>
          <Field label="Minimum order quantity" htmlFor="pmoq"><Input id="pmoq" type="number" min={1} value={p.moq ?? ""} onChange={(e) => set("moq", e.target.value ? Number(e.target.value) : null)} /></Field>
          <Field label="Customisation" htmlFor="pcust">
            <Select id="pcust" value={p.customisable ? "yes" : "no"} onChange={(e) => set("customisable", e.target.value === "yes")}><option value="yes">Customisable</option><option value="no">Standard only</option></Select>
          </Field>
          <Field label="Description" htmlFor="pdesc" required error={errors.description} className="sm:col-span-2"><Textarea id="pdesc" value={p.description} onChange={(e) => set("description", e.target.value)} aria-invalid={!!errors.description} /></Field>
        </div>
        <div>
          <p className="mb-2 text-[13px] font-semibold text-forest-900">Occasions</p>
          <div className="flex flex-wrap gap-2">
            {OCCASIONS.map((o) => {
              const on = p.occasions.includes(o.id);
              return (
                <button type="button" key={o.id} onClick={() => set("occasions", on ? p.occasions.filter((x) => x !== o.id) : [...p.occasions, o.id])} className={on ? "rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-ivory" : "rounded-full border border-line bg-ivory px-3 py-1.5 text-xs font-semibold text-ink/70"}>
                  {o.title}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Button type="button" variant="light" onClick={onClose}>Cancel</Button>
          <Button type="submit">{product.id ? "Save changes" : "Add product"}</Button>
        </div>
      </form>
    </Modal>
  );
}
