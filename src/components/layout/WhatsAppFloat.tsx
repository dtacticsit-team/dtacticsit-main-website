import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export function WhatsAppFloat() {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DTactics IT on WhatsApp"
      data-cursor="hover"
      className="fixed bottom-5 right-5 z-[60] inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#167A3B] text-white shadow-[0_12px_28px_-6px_rgba(22,122,59,0.65)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <MessageCircle size={22} aria-hidden="true" />
    </a>
  );
}
