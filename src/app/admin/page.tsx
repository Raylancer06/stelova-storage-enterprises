import type { Metadata } from "next";
import { getEnquiries, getProducts, getSiteContent } from "@/lib/store";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [products, content, enquiries] = await Promise.all([
    getProducts(),
    getSiteContent(),
    getEnquiries(),
  ]);

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-10 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            STELOVA CMS
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-extrabold">
            Product, Content &amp; Enquiry Management
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AdminDashboard
          initialProducts={products}
          initialContent={content}
          initialEnquiries={enquiries}
        />
      </section>
    </div>
  );
}
