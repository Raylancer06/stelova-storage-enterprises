import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { SiteContent } from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/data/seed";

export function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="bg-[#0A1E3F] text-white border-t-4 border-[#F5A900]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="bg-white inline-block p-2.5">
              <img
                src="/logo.png"
                alt={content.companyName}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              {content.aboutDescription}
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F5A900]">
              {content.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-white/15 pb-2">
              Corporate Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link href="/" className="hover:text-[#F5A900] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F5A900] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-[#F5A900] transition-colors">
                  Storage Solutions
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F5A900] transition-colors">
                  Engineering Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#F5A900] transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5A900] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/request-a-quote"
                  className="text-[#F5A900] font-semibold inline-flex items-center gap-1 hover:underline"
                >
                  Request a Quote <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-white/15 pb-2">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#F5A900] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-[#F5A900] font-semibold hover:underline"
                >
                  Full Product Catalogue →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-white/15 pb-2">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#F5A900] shrink-0 mt-1" />
                <span>{content.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#F5A900] shrink-0" />
                <span>
                  {content.phonePrimary} / {content.phoneSecondary}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#F5A900] shrink-0" />
                <a
                  href={`mailto:${content.email}`}
                  className="hover:text-[#F5A900] transition-colors"
                >
                  {content.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#F5A900] shrink-0" />
                <span>{content.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#07152D] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} {content.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>
              Crafted by{" "}
              <a
                href="https://raylancer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5A900] hover:underline font-medium"
              >
                Raylancer Services
              </a>
            </span>
            <Link href="/sitemap.xml" className="hover:text-white">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
