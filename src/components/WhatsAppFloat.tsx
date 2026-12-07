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
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE57] text-white rounded-full px-4 py-3 shadow-lg transition-all hover:-translate-y-0.5 group"
    >
      <MessageCircle className="h-5 w-5 fill-white text-white shrink-0" />
      <span className="text-xs font-bold tracking-wide uppercase hidden sm:inline pr-1">
        WhatsApp Chat
      </span>
    </a>
  );
}
