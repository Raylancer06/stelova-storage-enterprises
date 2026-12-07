"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello STELOVA Storage Enterprises, I would like to enquire about your industrial storage solutions."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with STELOVA on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-[#102C59] text-white border border-[#F5A900] px-4 py-3 shadow-lg hover:bg-[#0A1E3F] transition-colors group"
    >
      <span className="flex h-7 w-7 items-center justify-center bg-[#F5A900] text-[#102C59]">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="text-xs font-semibold tracking-wide uppercase hidden sm:inline">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
