"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  const whatsappLink = "https://wa.me/553534312488?text=Olá! Gostaria de fazer um pedido."

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Pedir pelo WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />

      {/* Button */}
      <span className="relative flex items-center gap-3 px-5 py-4 md:px-6 md:py-4 rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 hover:bg-[#20bd5a] transition-all duration-300 group-hover:scale-105">
        <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
        <span className="hidden md:inline font-semibold text-base">Pedir Agora</span>
      </span>
    </a>
  )
}
