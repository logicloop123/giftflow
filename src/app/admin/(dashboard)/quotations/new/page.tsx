"use client";

import { useState } from "react";
import { QuoteBuilder } from "@/components/admin/quote-builder";
import { useAdmin } from "@/lib/admin-store";

export default function NewQuotationPage() {
  const { quotations, customers } = useAdmin();
  const [initial] = useState(() => {
    const today = new Date();
    const valid = new Date(today);
    valid.setDate(valid.getDate() + 14);
    const n = 41 + quotations.length;
    return {
      id: `QT-${today.getFullYear()}-${String(n).padStart(3, "0")}`,
      customerId: customers[0].id,
      title: "",
      date: today.toISOString().slice(0, 10),
      validTill: valid.toISOString().slice(0, 10),
      status: "Draft" as const,
      items: [],
      deliveryCharge: 0,
      notes: "",
    };
  });
  return <QuoteBuilder initial={initial} isNew />;
}
