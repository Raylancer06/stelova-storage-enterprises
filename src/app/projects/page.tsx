import Link from "next/link";
import type { Metadata } from "next";
import { Check, MapPin, ArrowRight } from "lucide-react";
import { getSiteContent } from "@/lib/store";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore STELOVA Storage Enterprises industrial racking, mezzanine floor, cantilever rack, and cable tray installations.",
};

export default async function ProjectsPage() {
  const content = await getSiteContent();

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            Project Portfolio
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            Featured Installations &amp; Case Studies
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            Representative warehouse racking, structural mezzanine, cantilever, and cable management deployments engineered for industrial clients.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <StaggerGrid className="space-y-8">
          {content.projects.map((proj) => (
            <StaggerItem key={proj.id}>
              <div className="bg-white border border-[#DDE3EC] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                <div className="lg:col-span-5 h-64 lg:h-auto bg-[#E2E8F0]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#F5A900]">
                        {proj.sector}
                      </span>
                      <span className="text-[#CBD5E1]">|</span>
                      <span className="inline-flex items-center gap-1 text-[#526075]">
                        <MapPin className="h-3.5 w-3.5 text-[#102C59]" />
                        {proj.location}
                      </span>
                    </div>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-[#102C59]">
                      {proj.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#526075] leading-relaxed">
                      {proj.summary}
                    </p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#102C59]">
                      System Installed: {proj.systemInstalled}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {proj.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-sm text-[#202938]"
                        >
                          <span className="mt-1 h-4 w-4 bg-[#102C59] text-[#F5A900] flex items-center justify-center shrink-0">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
                    <Link
                      href="/request-a-quote"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#102C59] hover:text-[#F5A900]"
                    >
                      <span>Request Similar Configuration</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}
