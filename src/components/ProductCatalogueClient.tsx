"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, SlidersHorizontal, X } from "lucide-react";
import { Product } from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/data/seed";

export function ProductCatalogueClient({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="bg-white border border-[#DDE3EC] p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="h-4 w-4 text-[#526075] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search racks, mezzanine floors, compactors, cable trays..."
              aria-label="Search products"
              className="w-full border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-9 py-2.5 text-sm text-[#202938] focus:border-[#102C59] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526075] hover:text-[#102C59]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#526075]">
            <SlidersHorizontal className="h-4 w-4 text-[#102C59]" />
            <span>
              Showing {filtered.length} of {products.length} products
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F1F5F9]">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#102C59] text-white border-[#102C59]"
                : "bg-white text-[#202938] border-[#DDE3EC] hover:border-[#102C59]"
            }`}
          >
            All Products ({products.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#102C59] text-white border-[#102C59]"
                    : "bg-white text-[#202938] border-[#DDE3EC] hover:border-[#102C59]"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#DDE3EC] p-12 text-center">
          <p className="font-heading text-lg font-bold text-[#102C59]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-[#526075]">
            Try clearing your search term or selecting &ldquo;All Products&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-5 inline-flex items-center gap-2 bg-[#102C59] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="group bg-white border border-[#DDE3EC] hover:border-[#102C59] hover:shadow-lg transition-all flex flex-col"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="block h-52 overflow-hidden bg-[#F8FAFC] border-b border-[#DDE3EC]"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5A900]">
                      {product.category}
                    </span>
                    <Link href={`/products/${product.slug}`}>
                      <h2 className="mt-1 font-heading text-lg font-bold text-[#102C59] group-hover:text-[#1B3F7A]">
                        {product.name}
                      </h2>
                    </Link>
                    <p className="mt-2 text-sm text-[#526075] line-clamp-3 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102C59] hover:text-[#F5A900]"
                    >
                      <span>Product Details</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}
                      className="text-xs font-semibold text-[#526075] hover:text-[#102C59]"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
