"use client";

import { useState, type FormEvent } from "react";
import { CircleCheckBig, FlaskConical, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/form";
import { submitEnquiry } from "@/lib/enquiries";

const EMPTY = { name: "", company: "", email: "", phone: "", topic: "", message: "" };
type V = typeof EMPTY;

function validate(v: V) {
  const e: Partial<Record<keyof V, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.phone && !/^(\+91|0)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid 10-digit number or leave blank.";
  if (!v.topic) e.topic = "Choose a topic.";
  if (v.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  return e;
}

export function ContactForm() {
  const [v, setV] = useState<V>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof V, string>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | { id: string; mode: "database" | "demo" }>(null);

  const reg = (k: keyof V) => ({
    id: `c-${k}`,
    value: v[k],
    "aria-invalid": !!errors[k],
    onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }),
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const res = await submitEnquiry(
      { company: v.company || "—", contact: v.name, email: v.email, phone: v.phone, location: "", occasion: v.topic, giftType: "General enquiry", units: 0, budget: "", customisation: "", deliveryDate: "", notes: v.message },
      "contact-form",
    );
    setBusy(false);
    if (res.ok) setDone({ id: res.id, mode: res.mode });
    else setErrors({ message: res.error });
  }

  if (done)
    return (
      <div className="animate-fade-up py-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-gold shadow-[0_5px_0_0_var(--color-forest-900)]"><CircleCheckBig className="h-8 w-8" /></div>
        <h3 className="font-display mt-6 text-3xl text-forest-900">Message received.</h3>
        <p className="mt-2 text-muted">Reference <span className="font-mono font-semibold text-forest-900">{done.id}</span></p>
        {done.mode === "demo" && (
          <p className="mx-auto mt-6 flex max-w-md items-start gap-2 rounded-xl border border-gold/40 bg-gold-100/60 px-4 py-3 text-left text-sm text-forest-900">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" /> Demonstration mode: saved in this browser only. No message was actually sent.
          </p>
        )}
        <Button variant="light" className="mt-8" onClick={() => { setDone(null); setV(EMPTY); }}>Send another message</Button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="c-name" required error={errors.name}><Input {...reg("name")} autoComplete="name" /></Field>
        <Field label="Company" htmlFor="c-company"><Input {...reg("company")} autoComplete="organization" /></Field>
        <Field label="Email" htmlFor="c-email" required error={errors.email}><Input {...reg("email")} type="email" autoComplete="email" /></Field>
        <Field label="Phone" htmlFor="c-phone" error={errors.phone}><Input {...reg("phone")} type="tel" autoComplete="tel" /></Field>
      </div>
      <Field label="Topic" htmlFor="c-topic" required error={errors.topic}>
        <Select {...reg("topic")}>
          <option value="">Select a topic</option>
          <option>Corporate gifting enquiry</option>
          <option>Become a supplier / partner</option>
          <option>Existing order</option>
          <option>Media & partnerships</option>
          <option>Something else</option>
        </Select>
      </Field>
      <Field label="Message" htmlFor="c-message" required error={errors.message}><Textarea {...reg("message")} rows={5} /></Field>
      <Button type="submit" size="lg" disabled={busy}>
        {busy ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending…</> : <>Send Message <Send className="h-4 w-4" /></>}
      </Button>
    </form>
  );
}
