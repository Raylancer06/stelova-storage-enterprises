import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Check, ArrowRight, MessageCircle, ChevronRight } from "lucide-react";
import { getProductBySlug, getProducts, getSiteContent } from "@/lib/store";
import { ProductGallery } from "@/components/ProductGallery";
import { EnquiryForm } from "@/components/EnquiryForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allProducts, content] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
    getSiteContent(),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts.filter((p) =>
    product.relatedSlugs.includes(p.slug)
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: content.companyName,
    },
  };

  const whatsappUrl = `https://wa.me/${content.whatsappNumber}?text=${encodeURIComponent(
    `Hello STELOVA Storage Enterprises, I would like a quotation for ${product.name}.`
  )}`;

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#DDE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 text-xs text-[#526075] flex-wrap">
          <Link href="/" className="hover:text-[#102C59]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/products" className="hover:text-[#102C59]">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#102C59]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#102C59]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Gallery & Specs */}
          <div className="lg:col-span-7 space-y-8">
            <ProductGallery images={product.images} name={product.name} />

            {/* Description */}
            <div className="bg-white border border-[#DDE3EC] p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                {product.category}
              </span>
              <h1 className="mt-1 font-heading text-2xl sm:text-3xl font-extrabold text-[#102C59]">
                {product.name}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#202938] leading-relaxed">
                {product.description}
              </p>

              {/* Features & Applications */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E2E8F0]">
                <div>
                  <h2 className="font-heading text-base font-bold text-[#102C59] uppercase tracking-wider mb-3">
                    Key Features
                  </h2>
                  <ul className="space-y-2.5">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#526075]">
                        <span className="mt-1 h-4 w-4 bg-[#102C59] text-[#F5A900] flex items-center justify-center shrink-0">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-heading text-base font-bold text-[#102C59] uppercase tracking-wider mb-3">
                    Applications
                  </h2>
                  <ul className="space-y-2.5">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2.5 text-sm text-[#526075]">
                        <span className="mt-2 h-1.5 w-1.5 bg-[#F5A900] shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="bg-white border border-[#DDE3EC] p-6 sm:p-8">
              <h2 className="font-heading text-lg font-bold text-[#102C59] mb-4">
                Technical Specifications &amp; Configuration Options
              </h2>
              <div className="border border-[#DDE3EC] divide-y divide-[#DDE3EC]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-3 text-sm"
                  >
                    <div className="bg-[#F8FAFC] px-4 py-3 font-semibold text-[#102C59] border-b sm:border-b-0 sm:border-r border-[#DDE3EC]">
                      {spec.label}
                    </div>
                    <div className="sm:col-span-2 px-4 py-3 text-[#202938]">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#526075]">
                Note: Final structural gauge, bay dimensions, and load ratings are engineered to each project&rsquo;s site requirements.
              </p>
            </div>
          </div>

          {/* Right: Enquiry Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border-t-4 border-[#102C59] border-x border-b border-[#DDE3EC] p-6 sm:p-7 sticky top-28">
              <h2 className="font-heading text-xl font-bold text-[#102C59]">
                Enquire About {product.name}
              </h2>
              <p className="mt-1.5 text-xs text-[#526075] mb-5">
                Provide your required dimensions or bay count to receive a tailored quotation.
              </p>

              <EnquiryForm
                type="product"
                defaultProduct={product.name}
                compact
              />

              <div className="mt-5 pt-5 border-t border-[#E2E8F0]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#102C59] text-[#102C59] hover:bg-[#102C59] hover:text-white font-bold text-xs uppercase tracking-wider px-4 py-3 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#F5A900]" />
                  <span>Quick WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#DDE3EC]">
            <h2 className="font-heading text-2xl font-extrabold text-[#102C59] mb-6">
              Related Storage Systems
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="group bg-white border border-[#DDE3EC] hover:border-[#102C59] transition-colors flex flex-col"
                >
                  <div className="h-44 overflow-hidden bg-[#F8FAFC] border-b border-[#DDE3EC]">
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5A900]">
                        {rel.category}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-[#102C59]">
                        {rel.name}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#102C59]">
                      View Product <ArrowRight className="h-3.5 w-3.5 text-[#F5A900]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
