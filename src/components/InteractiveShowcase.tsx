"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Layers,
  Package,
  Ruler,
  Zap,
  Archive,
  Check,
  Sparkles,
} from "lucide-react";

const SYSTEMS = [
  {
    id: "pallet",
    label: "Pallet & Warehouse Racking",
    tag: "High-Bay Logistics",
    title: "Selective & Heavy-Duty Pallet Racking",
    desc: "Engineered for direct forklift access, clean FIFO/LIFO inventory flow, and maximum vertical cube utilization across distribution centers.",
    image: "/images/pallet-rack.jpg",
    highlights: [
      "100% selective pallet accessibility",
      "High-visibility safety yellow load beams",
      "Custom bay heights, depths, and beam levels",
    ],
    href: "/products/pallet-rack",
  },
  {
    id: "mezzanine",
    label: "Modular Mezzanine Floors",
    tag: "Vertical Expansion",
    title: "Freestanding Multi-Tier Steel Mezzanines",
    desc: "Double or triple your usable warehouse footprint within your existing ceiling height—bolt-together structural steel with zero major civil work.",
    image: "/images/mezzanine-floor.jpg",
    highlights: [
      "Freestanding bolted columns & structural joists",
      "Integrated safety handrails, gates & staircases",
      "Supports upper-tier shelving or packing zones",
    ],
    href: "/products/modular-mezzanine-floor",
  },
  {
    id: "specialized",
    label: "Cantilever & Compactors",
    tag: "Specialized Density",
    title: "Cantilever Racks & Mobile Compactors",
    desc: "Open-front cantilever arms for long pipes, bars, and timber—plus rail-mounted mobile compactors for high-density archives and parts.",
    image: "/images/cantilever-rack.jpg",
    highlights: [
      "Zero front column obstruction for long loads",
      "Track-mounted compactors eliminate fixed aisles",
      "Centralized locking & anti-tilt safety",
    ],
    href: "/products/cantilever-rack",
  },
  {
    id: "cable",
    label: "GI & MS Cable Trays",
    tag: "MEP Infrastructure",
    title: "Perforated & Ladder Electrical Cable Trays",
    desc: "Precision-fabricated Galvanized Iron (GI) and Mild Steel (MS) cable trays engineered for ventilated, organized power and data routing.",
    image: "/images/cable-tray.jpg",
    highlights: [
      "Perforated, ladder, and solid-bottom profiles",
      "Pre-galvanized, hot-dip galvanized & powder-coated",
      "Full suite of bends, tees, couplers & brackets",
    ],
    href: "/products/cable-tray",
  },
];

export function InteractiveSystemExplorer() {
  const [activeId, setActiveId] = useState(SYSTEMS[0].id);
  const current = SYSTEMS.find((s) => s.id === activeId) || SYSTEMS[0];

  return (
    <div className="bg-white border border-[#DDE3EC] shadow-sm overflow-hidden">
      {/* Interactive Tab Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#DDE3EC] bg-[#F8FAFC]">
        {SYSTEMS.map((sys) => {
          const isActive = sys.id === activeId;
          return (
            <button
              key={sys.id}
              type="button"
              onClick={() => setActiveId(sys.id)}
              className={`relative px-5 py-4 text-left transition-colors cursor-pointer ${
                isActive ? "bg-white text-[#102C59]" : "text-[#526075] hover:text-[#102C59]"
              }`}
            >
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#F5A900]">
                {sys.tag}
              </span>
              <span className="mt-0.5 block font-heading text-sm font-bold">
                {sys.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeSystemTab"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#102C59]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Animated Split Preview */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 relative h-72 lg:h-[400px] bg-[#0A1E3F] overflow-hidden">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3F]/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 bg-[#102C59]/90 backdrop-blur-sm border border-white/20 text-white px-3.5 py-2 text-xs font-semibold">
              {current.tag}
            </div>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                System Spotlight
              </span>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#102C59]">
                {current.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#526075] leading-relaxed">
                {current.desc}
              </p>
              <ul className="mt-6 space-y-2.5">
                {current.highlights.map((hl) => (
                  <li key={hl} className="flex items-center gap-2.5 text-sm text-[#202938]">
                    <span className="h-5 w-5 bg-[#102C59] text-[#F5A900] flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-4">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 bg-[#102C59] hover:bg-[#0A1E3F] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 transition-colors"
              >
                <span>View Specifications</span>
                <ArrowRight className="h-4 w-4 text-[#F5A900]" />
              </Link>
              <Link
                href={`/request-a-quote?product=${encodeURIComponent(current.title)}`}
                className="inline-flex items-center gap-2 border border-[#102C59] text-[#102C59] hover:bg-[#F3F5F8] font-bold text-xs uppercase tracking-wider px-5 py-3 transition-colors"
              >
                <span>Request Quote</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const FINDER_OPTIONS = [
  {
    id: "pallets",
    label: "Palletized Goods & Forklift Handling",
    icon: Package,
    recommendations: [
      { name: "Pallet Rack", slug: "pallet-rack", note: "100% selective forklift access" },
      { name: "Warehouse Rack", slug: "warehouse-rack", note: "High-bay vertical storage" },
      { name: "Heavy Duty Rack", slug: "heavy-duty-rack", note: "Reinforced structural loads" },
    ],
  },
  {
    id: "cartons",
    label: "Cartons, Bins & Spare Parts",
    icon: Layers,
    recommendations: [
      { name: "Shelving Rack", slug: "shelving-rack", note: "Modular hand-loaded shelving" },
      { name: "Slotted Angle Rack", slug: "slotted-angle-rack", note: "Flexible adjustable levels" },
      { name: "Warehouse Storage Rack", slug: "warehouse-storage-rack", note: "Fast SKU order picking" },
    ],
  },
  {
    id: "height",
    label: "Expand Floor Area Vertically",
    icon: Ruler,
    recommendations: [
      { name: "Modular Mezzanine Floor", slug: "modular-mezzanine-floor", note: "Bolt-together multi-tier deck" },
      { name: "Mezzanine Floor", slug: "mezzanine-floor", note: "Custom column grid platform" },
    ],
  },
  {
    id: "long-archive",
    label: "Pipes, Bars or Dense Archives",
    icon: Archive,
    recommendations: [
      { name: "Cantilever Rack", slug: "cantilever-rack", note: "Open-front pipe & timber storage" },
      { name: "Mobile Compactor", slug: "mobile-compactor", note: "High-density track shelving" },
      { name: "Office Almirah", slug: "office-almirah", note: "Secure steel office cabinets" },
    ],
  },
  {
    id: "cables",
    label: "Industrial Power & Data Cabling",
    icon: Zap,
    recommendations: [
      { name: "GI Cable Tray", slug: "gi-cable-tray", note: "Corrosion-resistant galvanized" },
      { name: "Ladder Type Cable Tray", slug: "ladder-type-cable-tray", note: "Long-span heavy power runs" },
      { name: "Electrical Cable Tray", slug: "electrical-cable-tray", note: "Ventilated plant routing" },
    ],
  },
];

export function StorageFinder() {
  const [selected, setSelected] = useState(FINDER_OPTIONS[0].id);
  const current = FINDER_OPTIONS.find((f) => f.id === selected) || FINDER_OPTIONS[0];

  return (
    <div className="bg-[#0A1E3F] text-white border border-white/15 p-6 sm:p-10 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/15">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive System Finder
          </span>
          <h3 className="mt-1.5 font-heading text-2xl sm:text-3xl font-extrabold">
            What Are You Looking to Store or Route?
          </h3>
        </div>
        <p className="text-xs text-[#CBD5E1] max-w-sm">
          Select your material profile below to see the recommended STELOVA engineering systems.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-2">
          {FINDER_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = opt.id === selected;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelected(opt.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-[#F5A900] text-[#102C59] border-[#F5A900]"
                    : "bg-[#102C59]/60 text-white border-white/10 hover:border-white/30"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-[#102C59]" : "text-[#F5A900]"
                  }`}
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {current.recommendations.map((rec) => (
                <Link
                  key={rec.slug}
                  href={`/products/${rec.slug}`}
                  className="group bg-[#102C59] border border-white/15 hover:border-[#F5A900] p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#F5A900]">
                      Recommended
                    </span>
                    <h4 className="mt-1 font-heading text-lg font-bold text-white group-hover:text-[#F5A900] transition-colors">
                      {rec.name}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#CBD5E1]">{rec.note}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
                    <span>Explore Specs</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#F5A900] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site & Load Assessment",
    desc: "We evaluate your floorplan, clear ceiling height, SKU dimensions, forklift aisle needs, and required load per level.",
  },
  {
    step: "02",
    title: "Custom Layout Engineering",
    desc: "Our engineers configure bay widths, upright profiles, and aisle clearances to maximize storage density safely.",
  },
  {
    step: "03",
    title: "Precision Fabrication",
    desc: "Components are formed from quality steel sections and finished with durable powder coating or galvanizing.",
  },
  {
    step: "04",
    title: "Delivery & Installation",
    desc: "Modular systems are delivered on schedule and floor-anchored cleanly on site for immediate operation.",
  },
];

export function InteractiveProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {PROCESS_STEPS.map((p, idx) => {
        const isActive = idx === activeStep;
        return (
          <button
            key={p.step}
            type="button"
            onClick={() => setActiveStep(idx)}
            onMouseEnter={() => setActiveStep(idx)}
            className={`relative text-left p-6 border transition-all cursor-pointer ${
              isActive
                ? "bg-[#102C59] text-white border-[#102C59] shadow-lg -translate-y-1"
                : "bg-[#F8FAFC] text-[#202938] border-[#DDE3EC] hover:border-[#102C59]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-heading text-3xl font-extrabold ${
                  isActive ? "text-[#F5A900]" : "text-[#102C59]/30"
                }`}
              >
                {p.step}
              </span>
              <span
                className={`h-2.5 w-2.5 ${
                  isActive ? "bg-[#F5A900]" : "bg-[#CBD5E1]"
                }`}
              />
            </div>
            <h3
              className={`mt-4 font-heading text-lg font-bold ${
                isActive ? "text-white" : "text-[#102C59]"
              }`}
            >
              {p.title}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                isActive ? "text-[#CBD5E1]" : "text-[#526075]"
              }`}
            >
              {p.desc}
            </p>
          </button>
        );
      })}
    </div>
  );
}
