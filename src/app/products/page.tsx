import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/store";
import { ProductCatalogueClient } from "@/components/ProductCatalogueClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product Catalogue | Warehouse Racks, Mezzanines & Cable Trays",
  description:
    "Browse all 19 STELOVA industrial storage products including Warehouse Racks, Pallet Racks, Mezzanine Floors, Cantilever Racks, Mobile Compactors, Office Almirahs, and Cable Trays.",
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            STELOVA Product Catalogue
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            Industrial Racking, Mezzanines &amp; Storage Systems
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            Filter by category or search across our complete line of engineered warehouse racks, shelving, office storage, and electrical cable trays.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Suspense
          fallback={
            <div className="bg-white border border-[#DDE3EC] p-8 text-sm text-[#526075]">
              Loading product catalogue...
            </div>
          }
        >
          <ProductCatalogueClient products={products} />
        </Suspense>
      </section>
    </div>
  );
}
