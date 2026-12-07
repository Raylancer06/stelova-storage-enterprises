import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ScrollProgress } from "@/components/ScrollProgress";
import { getProducts, getSiteContent } from "@/lib/store";

export const metadata: Metadata = {
  title: {
    default: "STELOVA Storage Enterprises | Smart Storage. Strong Solutions.",
    template: "%s | STELOVA Storage Enterprises",
  },
  description:
    "STELOVA Storage Enterprises designs and supplies heavy-duty warehouse racks, pallet racks, modular mezzanine floors, cantilever racks, mobile compactors, office almirahs, and cable trays.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [products, content] = await Promise.all([
    getProducts(),
    getSiteContent(),
  ]);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.companyName,
    description: content.aboutDescription,
    email: content.email,
    telephone: content.phonePrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress: content.address,
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F3F5F8] text-[#202938]">
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Header
          products={products}
          phone={content.phonePrimary}
          email={content.email}
        />
        <main className="flex-1">{children}</main>
        <Footer content={content} />
        <WhatsAppFloat whatsappNumber={content.whatsappNumber} />
      </body>
    </html>
  );
}
