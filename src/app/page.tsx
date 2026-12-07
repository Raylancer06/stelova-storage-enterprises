import Link from "next/link";
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Wrench,
  Ruler,
  Factory,
  Truck,
  ShoppingBag,
  Cpu,
  Building2,
  Zap,
  Check,
  Quote,
} from "lucide-react";
import { getProducts, getSiteContent } from "@/lib/store";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { FAQAccordion } from "@/components/FAQAccordion";
import {
  InteractiveSystemExplorer,
  StorageFinder,
  InteractiveProcess,
} from "@/components/InteractiveShowcase";

export const dynamic = "force-dynamic";

const CATEGORY_CARDS = [
  {
    title: "Warehouse & Pallet Racks",
    description:
      "Selective pallet racks, heavy-duty bays, and industrial racking built for forklift efficiency.",
    image: "/images/warehouse-rack.jpg",
    href: "/products?category=Warehouse+%26+Pallet+Racks",
    span: "lg:col-span-2",
  },
  {
    title: "Shelving & Slotted Angle Racks",
    description:
      "Modular slotted angle and steel shelving systems for spare parts, cartons, and stockrooms.",
    image: "/images/slotted-angle-rack.jpg",
    href: "/products?category=Shelving+%26+Slotted+Angle+Racks",
    span: "lg:col-span-1",
  },
  {
    title: "Mezzanine Floors",
    description:
      "Freestanding modular structural steel platforms that double usable warehouse floor area.",
    image: "/images/mezzanine-platform.jpg",
    href: "/products?category=Mezzanine+Floors",
    span: "lg:col-span-1",
  },
  {
    title: "Specialized Storage",
    description:
      "Cantilever racks for long pipes and bars, plus high-density mobile compactors on rails.",
    image: "/images/mobile-compactor.jpg",
    href: "/products?category=Specialized+Storage",
    span: "lg:col-span-2",
  },
  {
    title: "Office Storage",
    description:
      "Powder-coated steel office almirahs and telescopic vertical filing cabinets for secure records.",
    image: "/images/filing-cabinet.jpg",
    href: "/products?category=Office+Storage",
    span: "lg:col-span-1",
  },
  {
    title: "Cable Trays",
    description:
      "GI, Mild Steel, Perforated, and Ladder Type electrical cable trays for industrial plants.",
    image: "/images/gi-cable-tray.jpg",
    href: "/products?category=Cable+Trays",
    span: "lg:col-span-2",
  },
];

const INDUSTRIES = [
  {
    name: "Logistics & 3PL Warehouses",
    desc: "High-bay selective pallet racking and dock-to-stock organization.",
    icon: Truck,
  },
  {
    name: "Manufacturing & Plants",
    desc: "Heavy-duty racks, MRO tool cribs, and overhead cable management.",
    icon: Factory,
  },
  {
    name: "Automotive & Engineering",
    desc: "Cantilever bar racks, die storage, and multi-tier parts mezzanines.",
    icon: Wrench,
  },
  {
    name: "Retail & E-Commerce",
    desc: "Fast-pick shelving bays and multi-level fulfillment mezzanines.",
    icon: ShoppingBag,
  },
  {
    name: "Electrical & MEP Infrastructure",
    desc: "GI and MS perforated & ladder cable trays for power distribution.",
    icon: Zap,
  },
  {
    name: "Corporate & Institutional",
    desc: "Mobile compactors, steel office almirahs, and vertical filing cabinets.",
    icon: Building2,
  },
];

export default async function HomePage() {
  const [products, content] = await Promise.all([
    getProducts(),
    getSiteContent(),
  ]);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* 1. MODERN ASYMMETRIC INDUSTRIAL HERO */}
      <section className="relative bg-[#07152D] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-warehouse.jpg"
            alt="STELOVA High-Bay Industrial Warehouse Racking"
            className="w-full h-full object-cover opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07152D] via-[#07152D]/90 to-[#0A1E3F]/55" />
          <div className="absolute inset-0 bg-engineering-grid-dark opacity-70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal delay={0}>
                <div className="inline-flex items-center gap-2.5 border border-[#F5A900]/50 bg-[#102C59]/80 backdrop-blur-sm px-4 py-1.5 mb-6">
                  <span className="h-2 w-2 bg-[#F5A900] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                    {content.tagline}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.07}>
                <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-white">
                  {content.heroHeadline}
                </h1>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mt-5 text-base sm:text-lg text-[#D8E1EE] leading-relaxed max-w-2xl">
                  {content.heroSubheadline}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/request-a-quote"
                    className="inline-flex items-center gap-2.5 bg-[#F5A900] hover:bg-[#DC9700] text-[#102C59] font-bold text-sm px-7 py-4 transition-all hover:-translate-y-0.5 shadow-lg"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2.5 border border-white/30 bg-white/5 hover:bg-white/15 backdrop-blur-sm text-white font-semibold text-sm px-7 py-4 transition-all"
                  >
                    <span>Explore Product Catalogue</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Hero Card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.18}>
                <div className="bg-[#102C59]/85 backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5A900]">
                        Core Capabilities
                      </span>
                      <h2 className="font-heading text-lg font-bold text-white mt-0.5">
                        STELOVA Engineering Matrix
                      </h2>
                    </div>
                    <Layers className="h-6 w-6 text-[#F5A900]" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Product Lines", val: "19 Systems", href: "/products" },
                      { label: "Mezzanines", val: "Multi-Tier", href: "/products/modular-mezzanine-floor" },
                      { label: "Racking", val: "Custom Load", href: "/products/pallet-rack" },
                      { label: "Cable Trays", val: "GI & MS", href: "/products/cable-tray" },
                    ].map((stat) => (
                      <Link
                        key={stat.label}
                        href={stat.href}
                        className="group bg-[#07152D]/70 border border-white/10 hover:border-[#F5A900] p-4 transition-colors"
                      >
                        <p className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                          {stat.label}
                        </p>
                        <p className="mt-1 font-heading text-base font-extrabold text-white group-hover:text-[#F5A900] transition-colors">
                          {stat.val}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#CBD5E1]">
                    <span>Custom Bay &amp; Layout Design</span>
                    <Link
                      href="/solutions"
                      className="text-[#F5A900] font-bold inline-flex items-center gap-1 hover:underline"
                    >
                      Solutions <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#DDE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                About STELOVA Storage Enterprises
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59] leading-tight">
                {content.aboutHeadline}
              </h2>
              <p className="mt-4 text-base text-[#526075] leading-relaxed">
                {content.aboutDescription}
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Custom-engineered bay heights & depths",
                  "High-visibility safety powder coating",
                  "End-to-end layout & installation support",
                  "Industrial, commercial & office systems",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <span className="mt-1 h-4 w-4 bg-[#102C59] text-[#F5A900] flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm font-medium text-[#202938]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#102C59] hover:text-[#F5A900] transition-colors border-b-2 border-[#F5A900] pb-1"
                >
                  <span>Learn More About Our Engineering Approach</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative border border-[#DDE3EC] bg-[#F3F5F8] p-3 group">
                <div className="overflow-hidden">
                  <img
                    src="/images/mezzanine-floor.jpg"
                    alt="STELOVA Modular Structural Steel Mezzanine Floor"
                    className="w-full h-[360px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="bg-[#102C59] text-white p-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#F5A900] font-bold">
                      Structural Integrity
                    </p>
                    <p className="text-sm font-semibold mt-0.5">
                      Engineered around your exact warehouse load &amp; clear height
                    </p>
                  </div>
                  <Layers className="h-7 w-7 text-[#F5A900] shrink-0" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SYSTEM FINDER */}
      <section className="py-12 bg-[#F3F5F8] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <StorageFinder />
          </Reveal>
        </div>
      </section>

      {/* 3. BENTO PRODUCT CATEGORY SHOWCASE */}
      <section className="py-16 lg:py-24 bg-[#F3F5F8] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                  Product Categories
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59]">
                  Comprehensive Industrial Storage Systems
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#102C59] hover:text-[#F5A900] transition-colors"
              >
                <span>View All 19 Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORY_CARDS.map((cat) => (
              <StaggerItem key={cat.title} className={cat.span}>
                <Link
                  href={cat.href}
                  className="group relative block bg-white border border-[#DDE3EC] hover:border-[#102C59] transition-all hover:shadow-xl h-full overflow-hidden flex flex-col justify-between"
                >
                  <div className="h-56 overflow-hidden bg-[#E2E8F0] relative">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3F]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F5A900] group-hover:w-full transition-all duration-300" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#102C59] group-hover:text-[#1B3F7A]">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102C59]">
                      <span>Explore Category</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#F5A900] group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. INTERACTIVE SYSTEM SPOTLIGHT + FEATURED PRODUCTS */}
      <section className="py-16 lg:py-24 bg-white border-t border-b border-[#DDE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Interactive Explorer
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59]">
                Heavy-Duty Storage &amp; Cable Management Solutions
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#526075]">
                Switch between core STELOVA engineering systems below to inspect configurations, applications, and specifications.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveSystemExplorer />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <div className="group border border-[#DDE3EC] bg-[#F8FAFC] hover:bg-white hover:border-[#102C59] hover:shadow-lg transition-all flex flex-col h-full">
                  <div className="h-48 overflow-hidden bg-white border-b border-[#DDE3EC]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5A900]">
                        {product.category}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[#102C59]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#526075] line-clamp-3">
                        {product.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-xs font-bold uppercase tracking-wider text-[#102C59] hover:text-[#F5A900] inline-flex items-center gap-1"
                      >
                        <span>View Specifications</span>
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href={`/request-a-quote?product=${encodeURIComponent(product.name)}`}
                        className="text-xs font-semibold text-[#526075] hover:text-[#102C59]"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. WHY CHOOSE STELOVA */}
      <section className="py-16 lg:py-24 bg-[#102C59] text-white bg-engineering-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Engineering Advantage
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                Why Choose STELOVA Storage Enterprises
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Structural Reliability",
                desc: "Engineered steel sections and braced frames built for safe, continuous industrial loading.",
              },
              {
                icon: Ruler,
                title: "Tailored Dimensions",
                desc: "Every rack, mezzanine, and cable tray is sized to your facility layout and material handling workflow.",
              },
              {
                icon: Layers,
                title: "Modular Scalability",
                desc: "Bolt-together add-on bays and adjustable beam levels let your storage grow with your inventory.",
              },
              {
                icon: Cpu,
                title: "End-to-End Execution",
                desc: "From layout planning and fabrication to on-site installation, one dedicated team owns delivery.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="border border-white/15 bg-[#0A1E3F]/75 hover:border-[#F5A900] transition-colors p-6 h-full">
                    <div className="h-11 w-11 bg-[#F5A900] text-[#102C59] flex items-center justify-center mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. INDUSTRIES SERVED */}
      <section className="py-16 lg:py-24 bg-[#F3F5F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Sector Expertise
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59]">
                Industries We Serve
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#526075]">
                Purpose-built storage infrastructure across logistics, manufacturing, commercial, and MEP sectors.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <StaggerItem key={ind.name}>
                  <div className="bg-white border border-[#DDE3EC] hover:border-[#102C59] hover:shadow-md transition-all p-6 flex items-start gap-4 h-full">
                    <div className="h-10 w-10 bg-[#102C59] text-[#F5A900] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#102C59]">
                        {ind.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#526075] leading-relaxed">
                        {ind.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. INTERACTIVE OUR PROCESS */}
      <section className="py-16 lg:py-24 bg-white border-t border-b border-[#DDE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Execution Workflow
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59]">
                Our Engineering &amp; Installation Process
              </h2>
              <p className="mt-2 text-sm text-[#526075]">
                Hover or select any phase to inspect how STELOVA executes your project.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <InteractiveProcess />
          </Reveal>
        </div>
      </section>

      {/* 8. FEATURED PROJECTS */}
      <section className="py-16 lg:py-24 bg-[#F3F5F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                  Project Installations
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59]">
                  Featured Industrial Deployments
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#102C59] hover:text-[#F5A900]"
              >
                <span>View All Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.projects.slice(0, 4).map((proj) => (
              <StaggerItem key={proj.id}>
                <div className="group bg-white border border-[#DDE3EC] hover:border-[#102C59] hover:shadow-lg transition-all grid grid-cols-1 sm:grid-cols-12 overflow-hidden h-full">
                  <div className="sm:col-span-5 h-56 sm:h-auto bg-[#E2E8F0] overflow-hidden">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5A900]">
                        {proj.sector}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[#102C59]">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                        {proj.summary}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#F1F5F9] text-xs font-semibold text-[#202938]">
                      System: {proj.systemInstalled}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. CUSTOMER TESTIMONIALS */}
      <section className="py-16 lg:py-24 bg-white border-t border-b border-[#DDE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Client Feedback
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102C59]">
                Operational Impact Across Industries
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.testimonials.map((item) => (
              <StaggerItem key={item.id}>
                <div className="border border-[#DDE3EC] bg-[#F8FAFC] hover:bg-white hover:border-[#102C59] transition-all p-6 flex flex-col justify-between h-full">
                  <div>
                    <Quote className="h-7 w-7 text-[#F5A900] mb-4" />
                    <p className="text-sm text-[#202938] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                    <p className="text-sm font-bold text-[#102C59]">{item.role}</p>
                    <p className="text-xs text-[#526075]">{item.sector}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 10. FAQS */}
      <section className="py-16 lg:py-24 bg-[#F3F5F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Technical &amp; Ordering FAQs
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#102C59]">
                Frequently Asked Questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <FAQAccordion faqs={content.faqs} />
          </Reveal>
        </div>
      </section>

      {/* 11. REQUEST A QUOTE CTA */}
      <section className="bg-[#102C59] text-white py-16 border-t-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
              B2B Project Quotation
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              Ready to Optimize Your Warehouse or Industrial Facility?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#CBD5E1]">
              Share your facility dimensions, product category, and load requirements for a customized quotation from our engineering team.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 bg-[#F5A900] hover:bg-[#DC9700] text-[#102C59] font-bold text-sm px-7 py-4 transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-semibold text-sm px-7 py-4 transition-colors"
            >
              <span>Contact Sales</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
