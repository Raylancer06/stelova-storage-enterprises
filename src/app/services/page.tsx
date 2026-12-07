import Link from "next/link";
import type { Metadata } from "next";
import { Ruler, Sliders, Factory, Wrench, LifeBuoy, ArrowRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "STELOVA provides layout planning, system customization, fabrication and supply, on-site installation, and ongoing support.",
};

const SERVICES = [
  {
    icon: Ruler,
    title: "Layout & Space Planning",
    desc: "We assess your warehouse footprint, ceiling clearance, column grid, and material handling equipment to design efficient racking and mezzanine layouts.",
  },
  {
    icon: Sliders,
    title: "System Customization",
    desc: "Every rack, mezzanine platform, mobile compactor, and cable tray is configured to your required bay dimensions, load profile, and surface finish.",
  },
  {
    icon: Factory,
    title: "Fabrication & Supply",
    desc: "Precision-formed steel components manufactured and finished with industrial powder coating or galvanizing, delivered reliably to your project site.",
  },
  {
    icon: Wrench,
    title: "On-Site Installation",
    desc: "Structured assembly, floor-anchoring, alignment checks, and safety accessory fitment to ensure your storage infrastructure is ready for immediate use.",
  },
  {
    icon: LifeBuoy,
    title: "Expansion & Reconfiguration Support",
    desc: "As your inventory evolves, we support bay additions, beam elevation adjustments, and safe dismantling or relocation of modular systems.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            End-to-End Capabilities
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            Engineering &amp; Installation Services
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            From initial space assessment to final on-site installation, STELOVA supports every stage of your storage infrastructure project.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <StaggerItem key={srv.title}>
                <div className="bg-white border border-[#DDE3EC] p-7 h-full flex flex-col">
                  <div className="h-12 w-12 bg-[#102C59] text-[#F5A900] flex items-center justify-center mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-[#102C59]">
                    {srv.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#526075] leading-relaxed flex-1">
                    {srv.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <div className="mt-12 bg-[#102C59] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-xl font-bold">
              Schedule a Site Assessment or Layout Consultation
            </h2>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Share your facility details and our team will prepare a tailored engineering plan.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="inline-flex items-center gap-2 bg-[#F5A900] text-[#102C59] font-bold text-sm px-6 py-3 shrink-0"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
