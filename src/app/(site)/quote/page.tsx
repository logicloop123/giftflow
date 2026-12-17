import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, FileText, Headset, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { QuoteForm } from "@/components/site/quote-form";
import { Container } from "@/components/ui/misc";

export const metadata: Metadata = { title: "Request a Corporate Quote" };

const points = [
  { icon: Clock, title: "Response within 1 business day", body: "A curated shortlist with indicative pricing." },
  { icon: FileText, title: "Transparent quotation", body: "Unit price, customisation and delivery itemised." },
  { icon: Headset, title: "Dedicated account manager", body: "One point of contact from brief to delivery." },
  { icon: ShieldCheck, title: "Your data stays private", body: "Used only to respond to this enquiry." },
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate quotation"
        title={<>Tell us what you need. <em className="italic text-gold-600">We&apos;ll do the rest.</em></>}
        body="Share a few details about your gifting requirement and receive a tailored proposal with product options, customisation and delivery timelines."
      />
      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="rounded-[2rem] border border-line bg-ivory p-6 shadow-soft md:p-10">
            <Suspense fallback={<div className="space-y-4">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-12 rounded-xl" />)}</div>}>
              <QuoteForm />
            </Suspense>
          </div>
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            {points.map(({ icon: I, title, body }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-line bg-ivory/70 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest text-gold"><I className="h-5 w-5" /></div>
                <div>
                  <p className="font-semibold text-forest-900">{title}</p>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </div>
              </div>
            ))}
          </aside>
        </Container>
      </section>
    </>
  );
}
