import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Container, Logo } from "@/components/ui/misc";
import { CONTACT } from "@/data/company";

const cols = [
  { title: "Gifting", links: [["Catalogue", "/catalogue"], ["Welcome kits", "/catalogue?occasion=welcome"], ["Festive hampers", "/catalogue?category=Festive%20Hampers"], ["Premium gifts", "/catalogue?budget=above-2500"]] },
  { title: "Services", links: [["Custom gifting", "/custom-gifting"], ["Request a quote", "/quote"], ["Bulk orders", "/quote"]] },
  { title: "Company", links: [["About us", "/about"], ["Contact", "/contact"]] },
];

export function Footer() {
  return (
    <footer className="grain mt-auto bg-forest-900 text-ivory/80">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-relaxed text-ivory/60">
            Corporate Gifting, Simplified. Curated products, customisation and fulfilment for businesses across India.
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> {CONTACT.email}</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> {CONTACT.phone}</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {CONTACT.location}</li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">{c.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="transition hover:text-ivory">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} GiftFlow (concept prototype). All prices shown are indicative.</p>
          <p>Product photography: Unsplash placeholders.</p>
        </Container>
      </div>
    </footer>
  );
}
