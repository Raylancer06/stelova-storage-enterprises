import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Target, Compass, Award, ArrowRight } from "lucide-react";
import { getSiteContent } from "@/lib/store";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about STELOVA Storage Enterprises—our mission, vision, values, and commitment to industrial storage engineering quality.",
};

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            Corporate Profile
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            About {content.companyName}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            {content.tagline} — Engineering dependable industrial racking, mezzanine floors, and commercial storage infrastructure.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border border-[#DDE3EC] p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
                Company Overview
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#102C59]">
                {content.aboutHeadline}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#526075] leading-relaxed">
                {content.aboutDescription}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#526075] leading-relaxed">
                Whether outfitting a high-bay 3PL distribution center, expanding factory capacity with a modular mezzanine floor, or organizing corporate archives with mobile compactors, our focus remains consistent: structural reliability, space efficiency, and straightforward installation.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <img
                src="/images/hero-warehouse.jpg"
                alt="STELOVA Warehouse Racking Facility"
                className="w-full h-72 object-cover border border-[#DDE3EC]"
              />
            </Reveal>
          </div>
        </div>

        {/* Mission, Vision, Values, Quality */}
        <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "To deliver precision-engineered, cost-effective steel storage and cable management systems that help industrial and commercial facilities maximize every cubic foot safely.",
            },
            {
              icon: Compass,
              title: "Our Vision",
              desc: "To be a trusted engineering partner for warehouses, manufacturing plants, and commercial enterprises seeking scalable, long-lasting storage infrastructure.",
            },
            {
              icon: Award,
              title: "Core Values",
              desc: "Engineering honesty, structural safety, transparent specifications, and responsive client support from initial layout planning through final installation.",
            },
            {
              icon: ShieldCheck,
              title: "Quality Commitment",
              desc: "Every rack, mezzanine platform, almirah, and cable tray is fabricated using quality steel sections, accurate forming, and durable surface finishing.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="bg-white border border-[#DDE3EC] p-7 h-full">
                  <div className="h-11 w-11 bg-[#102C59] text-[#F5A900] flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#102C59]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#526075] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <div className="mt-12 bg-[#102C59] text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-xl font-bold">
              Plan Your Next Storage Project With STELOVA
            </h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Speak with our team about your warehouse layout or custom racking specifications.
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
