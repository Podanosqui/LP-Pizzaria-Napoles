import { Metadata } from "next"
import { MenuContent } from "@/components/menu-content"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export const metadata: Metadata = {
  title: "Cardápio | Pizzaria Nápoles",
  description: "Conheça nosso cardápio completo com mais de 50 sabores de pizza. Tradicionais, especiais, premium e doces. Peça pelo WhatsApp!"
}

export default function CardapioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <MenuContent />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
