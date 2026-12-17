"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CircleCheckBig, FlaskConical, LoaderCircle, Database, RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { BUDGETS, CATEGORIES, OCCASIONS, PRODUCTS } from "@/data/catalog";
import { submitEnquiry, type EnquiryInput } from "@/lib/enquiries";
import { cn } from "@/lib/utils";

type Values = Record<keyof Omit<EnquiryInput, "units" | "productRef">, string> & { units: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  company: "", contact: "", email: "", phone: "", location: "", occasion: "", giftType: "",
  units: "", budget: "", customisation: "", deliveryDate: "", notes: "",
};

const CUSTOMISATION_OPTIONS = ["Logo printing / engraving", "Name personalisation", "Custom packaging", "Personalised greeting card", "No customisation needed"];

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.company.trim().length < 2) e.company = "Please enter your company name.";
  if (v.contact.trim().length < 2) e.contact = "Please enter a contact person.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  const digits = v.phone.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (v.location.trim().length < 2) e.location = "Which city should we deliver to?";
  if (!v.occasion) e.occasion = "Select an occasion.";
  if (!v.giftType) e.giftType = "Select a gift type.";
  const units = Number(v.units);
  if (!Number.isInteger(units) || units < 10) e.units = "Minimum order is 10 units.";
  else if (units > 100000) e.units = "For orders above 1,00,000 units please contact us directly.";
  if (!v.budget) e.budget = "Select a budget range.";
  if (v.deliveryDate) {
    const min = new Date();
    min.setHours(0, 0, 0, 0);
    min.setDate(min.getDate() + 7);
    if (new Date(v.deliveryDate) < min) e.deliveryDate = "Please allow at least 7 days for sourcing and customisation.";
  }
  if (v.notes.length > 1000) e.notes = "Please keep instructions under 1,000 characters.";
  return e;
}

export function QuoteForm() {
  const params = useSearchParams();
  const product = PRODUCTS.find((p) => p.id === params.get("product"));
  const [values, setValues] = useState<Values>(() => ({
    ...EMPTY,
    giftType: product?.category ?? "",
    notes: product
      ? `Interested in: ${product.name} (${product.id})`
      : params.get("type") === "custom-box"
        ? "Custom branded gift box (box colour, logo, ribbon and personalised notes)."
        : "",
  }));
  const [custom, setCustom] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState<{ id: string; mode: "database" | "demo" } | null>(null);

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  }, []);

  const update = (k: keyof Values) => (e: { target: { value: string } }) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched) setErrors(validate(next));
  };
  const reg = (k: keyof Values) => ({ id: k, name: k, value: values[k], onChange: update(k), "aria-invalid": !!errors[k] });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setStatus("submitting");
    setServerError("");
    const res = await submitEnquiry({
      ...values,
      units: Number(values.units),
      customisation: custom.join(", ") || "Not specified",
      productRef: product?.id,
    });
    if (res.ok) {
      setResult({ id: res.id, mode: res.mode });
      setStatus("idle");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setStatus("error");
      setServerError(res.error);
    }
  }

  if (result) return <Confirmation id={result.id} mode={result.mode} values={values} custom={custom} onReset={() => { setResult(null); setValues(EMPTY); setCustom([]); setTouched(false); }} />;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-10">
      {product && (
        <div className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-gold-100/60 px-5 py-4 text-sm text-forest-900">
          <span className="font-semibold">Quoting for:</span> {product.name}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className="font-display mb-5 text-2xl text-forest-900">1. Company details</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Company name" htmlFor="company" required error={errors.company}><Input {...reg("company")} placeholder="Acme Technologies Pvt. Ltd." autoComplete="organization" /></Field>
          <Field label="Contact person" htmlFor="contact" required error={errors.contact}><Input {...reg("contact")} placeholder="Full name" autoComplete="name" /></Field>
          <Field label="Official email" htmlFor="email" required error={errors.email} hint="Your work email helps us verify the enquiry."><Input {...reg("email")} type="email" placeholder="name@company.com" autoComplete="email" /></Field>
          <Field label="Phone number" htmlFor="phone" required error={errors.phone}><Input {...reg("phone")} type="tel" placeholder="+91 98XXX XXXXX" autoComplete="tel" /></Field>
          <Field label="Company location" htmlFor="location" required error={errors.location} className="md:col-span-2"><Input {...reg("location")} placeholder="City, State" autoComplete="address-level2" /></Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="font-display mb-5 text-2xl text-forest-900">2. Gifting requirement</legend>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Occasion" htmlFor="occasion" required error={errors.occasion}>
            <Select {...reg("occasion")}>
              <option value="">Select occasion</option>
              {OCCASIONS.map((o) => <option key={o.id} value={o.title}>{o.title}</option>)}
              <option value="Other">Other</option>
            </Select>
          </Field>
          <Field label="Type of gifts required" htmlFor="giftType" required error={errors.giftType}>
            <Select {...reg("giftType")}>
              <option value="">Select type</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              <option value="Mixed / Not sure yet">Mixed / Not sure yet</option>
            </Select>
          </Field>
          <Field label="Number of units" htmlFor="units" required error={errors.units}><Input {...reg("units")} type="number" min={10} inputMode="numeric" placeholder="e.g. 250" /></Field>
          <Field label="Budget per gift" htmlFor="budget" required error={errors.budget}>
            <Select {...reg("budget")}>
              <option value="">Select budget</option>
              {BUDGETS.map((b) => <option key={b.id} value={b.label}>{b.label}</option>)}
            </Select>
          </Field>
          <Field label="Expected delivery date" htmlFor="deliveryDate" error={errors.deliveryDate} hint="Leave blank if flexible."><Input {...reg("deliveryDate")} type="date" min={minDate} /></Field>
        </div>

        <div className="space-y-2.5">
          <p className="text-[13px] font-semibold text-forest-900">Customisation requirements</p>
          <div className="flex flex-wrap gap-2">
            {CUSTOMISATION_OPTIONS.map((c) => {
              const on = custom.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCustom((prev) => (on ? prev.filter((x) => x !== c) : [...prev, c]))}
                  className={cn(
                    "rounded-xl border px-4 py-2.5 text-[13px] font-semibold transition-all active:translate-y-[3px] active:shadow-none",
                    on ? "border-forest bg-forest text-ivory shadow-[0_3px_0_0_var(--color-forest-900)]" : "border-line bg-ivory text-ink/80 shadow-[0_3px_0_0_var(--color-line)] hover:-translate-y-px",
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        <Field label="Additional instructions" htmlFor="notes" error={errors.notes} hint={`${values.notes.length}/1000`}>
          <Textarea {...reg("notes")} placeholder="Brand guidelines, delivery locations, packaging preferences…" />
        </Field>
      </fieldset>

      {status === "error" && <p role="alert" className="rounded-xl border border-danger/30 bg-[#f5e3e0] px-4 py-3 text-sm text-danger">{serverError}</p>}
      {touched && Object.keys(errors).length > 0 && (
        <p role="alert" className="text-sm font-medium text-danger">Please fix {Object.keys(errors).length} highlighted field{Object.keys(errors).length > 1 ? "s" : ""} above.</p>
      )}

      <div className="flex flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs text-muted">By submitting, you agree to be contacted about this enquiry. We never share your details with third parties.</p>
        <Button type="submit" size="lg" disabled={status === "submitting"} className="min-w-56">
          {status === "submitting" ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Submitting…</> : <>Request My Quote <ArrowRight className="h-4 w-4" /></>}
        </Button>
      </div>
    </form>
  );
}

function Confirmation({ id, mode, values, custom, onReset }: { id: string; mode: "database" | "demo"; values: Values; custom: string[]; onReset: () => void }) {
  const rows: [string, string][] = [
    ["Company", values.company], ["Contact", `${values.contact} · ${values.email}`], ["Occasion", values.occasion],
    ["Gift type", values.giftType], ["Units", Number(values.units).toLocaleString("en-IN")], ["Budget / gift", values.budget],
    ["Customisation", custom.join(", ") || "Not specified"], ["Delivery by", values.deliveryDate || "Flexible"],
  ];
  return (
    <div className="animate-fade-up">
      <div className="flex flex-col items-center text-center">
        <div className="relative grid h-20 w-20 place-items-center rounded-full bg-forest text-gold shadow-[0_6px_0_0_var(--color-forest-900)]">
          <span className="absolute inset-0 animate-ping rounded-full bg-forest/20 [animation-iteration-count:2]" />
          <CircleCheckBig className="h-9 w-9" />
        </div>
        <h2 className="font-display mt-7 text-4xl text-forest-900">Thank you — your enquiry is in.</h2>
        <p className="mt-3 max-w-lg text-muted">
          {mode === "database"
            ? "Our gifting team will review your requirement and share a curated proposal with indicative pricing within one business day."
            : "In the live product, our gifting team would now review your requirement and send a curated proposal within one business day."}
        </p>
        <p className="mt-5 rounded-full border border-line bg-ivory px-4 py-1.5 text-sm">Reference <strong className="font-mono text-forest-900">{id}</strong></p>
      </div>

      <div
        className={cn(
          "mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border px-5 py-4 text-sm",
          mode === "demo" ? "border-gold/40 bg-gold-100/60 text-forest-900" : "border-success/30 bg-[#e5f0e8] text-success",
        )}
      >
        {mode === "demo" ? <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" /> : <Database className="mt-0.5 h-4 w-4 shrink-0" />}
        <p>
          {mode === "demo" ? (
            <><strong>Demonstration mode.</strong> No database is connected, so this enquiry was saved only in this browser (localStorage). No email was sent. It will appear in the admin dashboard on this device.</>
          ) : (
            <><strong>Saved to database.</strong> Your enquiry has been recorded securely.</>
          )}
        </p>
      </div>

      <dl className="mx-auto mt-8 grid max-w-2xl gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className="bg-ivory px-5 py-4">
            <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{k}</dt>
            <dd className="mt-1 text-sm font-semibold text-forest-900">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/catalogue">Continue browsing <ArrowRight className="h-4 w-4" /></ButtonLink>
        <Button variant="light" onClick={onReset}><RotateCcw className="h-4 w-4" /> Submit another enquiry</Button>
      </div>
    </div>
  );
}
