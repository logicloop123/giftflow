import type { Metadata } from "next";
import { AtSign, Building, Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/misc";
import { CONTACT } from "@/data/company";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "General enquiries", value: CONTACT.email },
    { icon: Building, label: "Business & bulk orders", value: CONTACT.salesEmail },
    { icon: Phone, label: "Phone", value: CONTACT.phone },
    { icon: MapPin, label: "Location", value: CONTACT.location },
    { icon: Clock, label: "Hours", value: CONTACT.hours },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let&apos;s plan something <em className="italic text-gold-600">memorable.</em></>} body="Questions about products, partnerships or an existing order? Send us a note and the right person will get back to you." />
      <section className="pb-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="rounded-[2rem] border border-line bg-ivory p-6 shadow-soft md:p-10">
            <ContactForm />
          </div>
          <aside className="space-y-6">
            <div className="grain rounded-[2rem] bg-forest-900 p-8 text-ivory">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Business enquiries</p>
              <ul className="mt-6 space-y-5">
                {details.map(({ icon: I, label, value }) => (
                  <li key={label} className="flex gap-3">
                    <I className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs text-ivory/50">{label}</p>
                      <p className="font-semibold">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-white/5 px-4 py-3 text-xs text-ivory/55">Placeholder details — to be replaced with official contact information.</p>
            </div>
            <div className="rounded-[2rem] border border-line bg-ivory p-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-600">Follow us</p>
              <div className="mt-5 space-y-3">
                {CONTACT.socials.map((s) => (
                  <span key={s.label} className="flex items-center justify-between rounded-xl border border-line bg-cream px-4 py-3 text-sm">
                    <span className="inline-flex items-center gap-2 font-semibold text-forest-900">{s.label === "LinkedIn" ? <Globe className="h-4 w-4" /> : <AtSign className="h-4 w-4" />}{s.label}</span>
                    <span className="text-muted">{s.handle} · soon</span>
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
