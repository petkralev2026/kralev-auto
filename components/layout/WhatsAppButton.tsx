"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Пишете ни в WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-charcoal-950 shadow-lift transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <MessageCircle size={26} strokeWidth={2} />
    </a>
  );
}
