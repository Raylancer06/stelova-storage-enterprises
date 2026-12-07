import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/store";
import { QuoteClientForm } from "@/components/QuoteClientForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a B2B quotation from STELOVA Storage Enterprises for warehouse racks, mezzanine floors, compactors, and cable trays.",
};

export default async function RequestQuotePage() {
  const products = await getProducts();
  const productNames = products.map((p) => p.name);

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            B2B Quotation Desk
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            Request a Custom Storage Quotation
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            Select your required storage system, specify approximate quantities or floor area, and optionally upload a layout drawing.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border-t-4 border-[#102C59] border-x border-b border-[#DDE3EC] p-7 sm:p-10">
          <Suspense fallback={<div className="text-sm text-[#526075]">Loading form...</div>}>
            <QuoteClientForm productOptions={productNames} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
