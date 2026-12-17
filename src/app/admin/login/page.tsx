"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, LoaderCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form";
import { Logo } from "@/components/ui/misc";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !password) return setError("Enter your email and password.");
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (res.ok) {
      router.replace("/admin");
      router.refresh();
    } else {
      setError((await res.json().catch(() => ({}))).error ?? "Sign-in failed.");
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="grain relative hidden flex-col justify-between overflow-hidden bg-forest-900 p-12 text-ivory lg:flex">
        <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <Logo light />
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Operations console</p>
          <h1 className="font-display mt-4 text-5xl leading-tight">Every enquiry, quotation and delivery — in one place.</h1>
          <p className="mt-4 max-w-md text-ivory/60">Internal tool for the GiftFlow team. Contains demonstration data only.</p>
        </div>
        <p className="relative text-xs text-ivory/40">Restricted area · activity may be logged</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm animate-fade-up">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted hover:text-forest"><ArrowLeft className="h-4 w-4" /> Back to website</Link>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold shadow-[0_4px_0_0_var(--color-forest-900)]"><Lock className="h-5 w-5" /></div>
          <h2 className="font-display mt-6 text-3xl text-forest-900">Admin sign in</h2>
          <p className="mt-2 text-sm text-muted">Use the demo admin credentials configured in your environment file.</p>
          <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
            <Field label="Email" htmlFor="email"><Input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Field label="Password" htmlFor="password"><Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
            {error && <p role="alert" className="rounded-xl bg-[#f5e3e0] px-4 py-3 text-sm text-danger">{error}</p>}
            <Button type="submit" className="w-full" size="lg" disabled={busy}>
              {busy ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Signing in…</> : "Sign in to dashboard"}
            </Button>
          </form>
          <p className="mt-8 flex items-center gap-2 text-xs text-muted"><ShieldCheck className="h-4 w-4 text-success" /> Session cookie is HTTP-only and signed server-side.</p>
        </div>
      </div>
    </div>
  );
}
