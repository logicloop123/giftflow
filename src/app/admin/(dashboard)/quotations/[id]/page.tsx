"use client";

import { useParams } from "next/navigation";
import { FileText } from "lucide-react";
import { QuoteBuilder } from "@/components/admin/quote-builder";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";
import { useAdmin } from "@/lib/admin-store";

export default function QuotationPage() {
  const { id } = useParams<{ id: string }>();
  const q = useAdmin().quotations.find((x) => x.id === id);
  if (!q) return <EmptyState icon={<FileText className="h-6 w-6" />} title="Quotation not found" body="It may have been reset with the demo data." action={<ButtonLink href="/admin/quotations" variant="light">Back to quotations</ButtonLink>} />;
  return <QuoteBuilder key={q.id} initial={q} />;
}
