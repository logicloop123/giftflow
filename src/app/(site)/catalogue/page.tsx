import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueBrowser, CatalogueSkeleton } from "@/components/site/catalogue-browser";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Container } from "@/components/ui/misc";

export const metadata: Metadata = { title: "Product Catalogue" };

export default function CataloguePage() {
  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title={<>Curated corporate gifts, <em className="italic text-gold-600">ready to brand.</em></>}
        body="Browse merchandise, welcome kits, premium gifts, festive hampers and technology gifts. Every price is indicative — share your quantity and we'll confirm exact pricing."
      />
      <section className="pb-24">
        <Container>
          <Suspense fallback={<CatalogueSkeleton />}>
            <CatalogueBrowser />
          </Suspense>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
