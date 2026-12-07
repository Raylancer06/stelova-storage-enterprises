"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ArrowRight,
  Search,
} from "lucide-react";
import { Product } from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/data/seed";

interface HeaderProps {
  products: Product[];
  phone: string;
  email: string;
}

export function Header({ products, phone, email }: HeaderProps) {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products", hasMega: true },
    { label: "Solutions", href: "/solutions" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#CBD5E1] shadow-md"
          : "bg-white border-[#DDE3EC]"
      }`}
    >
      {/* Top Corporate Bar */}
      <div className="bg-[#102C59] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <p className="hidden md:block text-[#D8E1EE] tracking-wide">
            Smart Storage. Strong Solutions. — Industrial Racking &amp; Mezzanine Systems
          </p>
          <div className="flex items-center gap-5 ml-auto">
            <a
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-1.5 hover:text-[#F5A900] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#F5A900]" />
              <span>{phone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#F5A900] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#F5A900]" />
              <span>{email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className="relative bg-white"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="STELOVA Storage Enterprises Home"
          >
            <img
              src="/logo.png"
              alt="STELOVA Storage Enterprises"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasMega) {
                return (
                  <div
                    key={item.href}
                    onMouseEnter={() => setMegaOpen(true)}
                    className="relative"
                  >
                    <Link
                      href={item.href}
                      onFocus={() => setMegaOpen(true)}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "text-[#102C59] border-b-2 border-[#F5A900]"
                          : "text-[#202938] hover:text-[#102C59]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          megaOpen ? "rotate-180 text-[#F5A900]" : ""
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#102C59] border-b-2 border-[#F5A900]"
                      : "text-[#202938] hover:text-[#102C59]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/products"
              aria-label="Search products"
              className="hidden sm:inline-flex items-center justify-center h-10 w-10 border border-[#DDE3EC] text-[#102C59] hover:border-[#102C59] transition-colors"
            >
              <Search className="h-4 w-4" />
            </Link>

            <Link
              href="/request-a-quote"
              className="hidden sm:inline-flex items-center gap-2 bg-[#F5A900] hover:bg-[#DC9700] text-[#102C59] font-bold text-sm px-5 py-2.5 transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 border border-[#DDE3EC] text-[#102C59]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-b border-[#CBD5E1] shadow-xl z-50"
            >
              <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-6">
                <div className="col-span-9 grid grid-cols-3 gap-6">
                  {PRODUCT_CATEGORIES.map((category) => {
                    const catProducts = products.filter(
                      (p) => p.category === category
                    );
                    return (
                      <div key={category} className="space-y-2.5">
                        <Link
                          href={`/products?category=${encodeURIComponent(category)}`}
                          onClick={() => setMegaOpen(false)}
                          className="block text-xs font-bold uppercase tracking-wider text-[#102C59] border-b border-[#E2E8F0] pb-1.5 hover:text-[#F5A900] transition-colors"
                        >
                          {category}
                        </Link>
                        <ul className="space-y-1.5">
                          {catProducts.map((p) => (
                            <li key={p.id}>
                              <Link
                                href={`/products/${p.slug}`}
                                onClick={() => setMegaOpen(false)}
                                className="text-sm text-[#334155] hover:text-[#102C59] hover:translate-x-0.5 inline-flex items-center gap-1.5 transition-all"
                              >
                                <span className="h-1 w-1 bg-[#F5A900]" />
                                <span>{p.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <div className="col-span-3 bg-[#102C59] text-white p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#F5A900] mb-2">
                      Custom Engineering
                    </span>
                    <h3 className="font-heading text-lg font-bold leading-snug mb-2">
                      Need a Custom Warehouse Layout?
                    </h3>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      Share your ceiling height, bay count, and load specs for a tailored structural quotation.
                    </p>
                  </div>
                  <Link
                    href="/request-a-quote"
                    onClick={() => setMegaOpen(false)}
                    className="mt-5 inline-flex items-center justify-center gap-2 bg-[#F5A900] text-[#102C59] font-bold text-xs uppercase tracking-wider px-4 py-2.5 hover:bg-[#DC9700] transition-colors"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden bg-white border-t border-[#DDE3EC]"
            >
              <div className="px-4 py-5 space-y-2">
                {navItems.map((item) =>
                  item.hasMega ? (
                    <div key={item.href} className="border-b border-[#F1F5F9] pb-2">
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                        className="w-full flex items-center justify-between py-2 text-sm font-semibold text-[#202938]"
                      >
                        <span>Products</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileProductsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobileProductsOpen && (
                        <div className="pl-3 pt-1 pb-2 space-y-2">
                          <Link
                            href="/products"
                            onClick={() => setMobileOpen(false)}
                            className="block text-xs font-bold text-[#102C59] uppercase tracking-wider"
                          >
                            View All 19 Products →
                          </Link>
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <Link
                              key={cat}
                              href={`/products?category=${encodeURIComponent(cat)}`}
                              onClick={() => setMobileOpen(false)}
                              className="block text-sm text-[#526075] py-1"
                            >
                              {cat}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm font-semibold text-[#202938] border-b border-[#F1F5F9]"
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <div className="pt-3">
                  <Link
                    href="/request-a-quote"
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F5A900] text-[#102C59] font-bold text-sm px-5 py-3"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
