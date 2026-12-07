import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Storage Solutions",
  description:
    "Explore STELOVA warehouse, industrial, pallet, office, retail, and customized storage solutions.",
};

const SOLUTIONS = [
  {
    title: "Warehouse Storage Solutions",
    image: "/images/hero-warehouse.jpg",
    summary:
      "Maximize vertical cube utilization and streamline order fulfillment with modular warehouse racking and multi-tier pick aisles.",
    points: [
      "High-bay selective and multi-bay warehouse racks",
      "Optimized aisle widths for forklifts and reach trucks",
      "Clear SKU segregation and FIFO/LIFO inventory flow",
    ],
    href: "/products?category=Warehouse+%26+Pallet+Racks",
  },
  {
    title: "Industrial & Plant Storage Solutions",
    image: "/images/cantilever-rack.jpg",
    summary:
      "Heavy-duty structural racking, cantilever systems, and overhead cable trays built for demanding manufacturing floors.",
    points: [
      "Heavy-duty die, mold, and machinery part racks",
      "Cantilever racks for pipes, bars, and structural profiles",
      "GI & MS perforated and ladder cable trays",
    ],
    href: "/products?category=Specialized+Storage",
  },
  {
    title: "Pallet Storage Solutions",
    image: "/images/pallet-rack.jpg",
    summary:
      "Direct-access palletized storage engineered around your pallet dimensions, forklift reach height, and load weight.",
    points: [
      "100% selective pallet accessibility",
      "Safety-yellow beams and upright column guards",
      "Expandable bay configurations",
    ],
    href: "/products/pallet-rack",
  },
  {
    title: "Mezzanine Space Expansion",
    image: "/images/mezzanine-floor.jpg",
    summary:
      "Convert unused overhead warehouse height into productive second-tier storage or operational workspace without civil construction.",
    points: [
      "Freestanding bolt-together steel structures",
      "Custom column grids, staircases, and safety railings",
      "Integrates seamlessly with ground and upper-tier shelving",
    ],
    href: "/products/modular-mezzanine-floor",
  },
  {
    title: "Office & Archive Solutions",
    image: "/images/office-storage.jpg",
    summary:
      "High-density mobile compactors, steel office almirahs, and vertical filing cabinets for secure document and asset management.",
    points: [
      "Track-mounted mobile compactors saving floor space",
      "Multi-point locking CRCA steel office almirahs",
      "Anti-tilt telescopic vertical filing cabinets",
    ],
    href: "/products?category=Office+Storage",
  },
  {
    title: "Retail & Commercial Stockroom Solutions",
    image: "/images/shelving-rack.jpg",
    summary:
      "Clean, modular slotted angle and shelving racks designed for fast backroom replenishment and organized spare-parts bins.",
    points: [
      "Adjustable shelf elevations for mixed carton sizes",
      "Quick assembly and easy future reconfiguration",
      "Scratch-resistant powder-coated finishes",
    ],
    href: "/products?category=Shelving+%26+Slotted+Angle+Racks",
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            Tailored Applications
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            Industrial &amp; Commercial Storage Solutions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            From high-bay palletized logistics to compact corporate archives, STELOVA configures storage systems around your operational workflow.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOLUTIONS.map((sol) => (
            <StaggerItem key={sol.title}>
              <div className="bg-white border border-[#DDE3EC] flex flex-col h-full">
                <div className="h-56 overflow-hidden border-b border-[#DDE3EC]">
                  <img
                    src={sol.image}
                    alt={sol.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-[#102C59]">
                      {sol.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#526075] leading-relaxed">
                      {sol.summary}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {sol.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm text-[#202938]"
                        >
                          <span className="mt-1 h-4 w-4 bg-[#102C59] text-[#F5A900] flex items-center justify-center shrink-0">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                    <Link
                      href={sol.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#102C59] hover:text-[#F5A900]"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/request-a-quote"
                      className="text-xs font-semibold text-[#526075] hover:text-[#102C59]"
                    >
                      Request Layout Quote
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal delay={0.1}>
          <div className="mt-12 bg-white border border-[#DDE3EC] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#102C59]">
                Need a Customized Storage Solution?
              </h2>
              <p className="mt-1 text-sm text-[#526075]">
                Upload your floorplan or share your site dimensions for a custom engineering proposal.
              </p>
            </div>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center gap-2 bg-[#F5A900] text-[#102C59] font-bold text-sm px-6 py-3 shrink-0"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
