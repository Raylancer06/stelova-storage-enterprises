import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { getSiteContent } from "@/lib/store";
import { EnquiryForm } from "@/components/EnquiryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact STELOVA Storage Enterprises for industrial storage racking, mezzanine floors, office cabinets, and cable tray enquiries.",
};

export default async function ContactPage() {
  const content = await getSiteContent();
  const whatsappUrl = `https://wa.me/${content.whatsappNumber}?text=${encodeURIComponent(
    "Hello STELOVA Storage Enterprises, I would like to discuss a storage project."
  )}`;

  return (
    <div className="bg-[#F3F5F8] min-h-screen">
      <section className="bg-[#102C59] text-white py-14 border-b-4 border-[#F5A900]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5A900]">
            Get in Touch
          </span>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold">
            Contact {content.companyName}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-2xl">
            Reach out to our engineering and sales team for product specifications, site visits, or project quotations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DDE3EC] p-7 space-y-5">
              <h2 className="font-heading text-xl font-bold text-[#102C59]">
                Corporate &amp; Sales Office
              </h2>

              <div className="space-y-4 text-sm text-[#202938]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#F5A900] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#102C59]">Address</p>
                    <p className="text-[#526075] mt-0.5">{content.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#F5A900] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#102C59]">Phone</p>
                    <p className="text-[#526075] mt-0.5">
                      {content.phonePrimary} / {content.phoneSecondary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#F5A900] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#102C59]">Email</p>
                    <a
                      href={`mailto:${content.email}`}
                      className="text-[#526075] hover:text-[#102C59] mt-0.5 block"
                    >
                      {content.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#F5A900] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#102C59]">Business Hours</p>
                    <p className="text-[#526075] mt-0.5">{content.workingHours}</p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE57] text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 transition-colors"
              >
                <MessageCircle className="h-4 w-4 fill-white text-white" />
                <span>Connect on WhatsApp</span>
              </a>
            </div>

            {/* Embedded Map */}
            <div className="bg-white border border-[#DDE3EC] p-2">
              <iframe
                title="STELOVA Location Map - Sultanpuri Industrial Area, New Delhi"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.045%2C28.685%2C77.085%2C28.715&layer=mapnik"
                className="w-full h-64 border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border-t-4 border-[#102C59] border-x border-b border-[#DDE3EC] p-7 sm:p-9">
              <h2 className="font-heading text-2xl font-bold text-[#102C59]">
                Send Us an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-[#526075] mb-6">
                Fill in your details below and our team will get back to you promptly.
              </p>
              <EnquiryForm type="contact" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
