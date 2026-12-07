"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/EnquiryForm";

export function QuoteClientForm({
  productOptions,
}: {
  productOptions: string[];
}) {
  const searchParams = useSearchParams();
  const defaultProduct = searchParams.get("product") || "";

  return (
    <EnquiryForm
      type="quote"
      defaultProduct={defaultProduct}
      productOptions={productOptions}
      allowAttachment
    />
  );
}
