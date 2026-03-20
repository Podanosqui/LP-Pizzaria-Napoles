"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle, ChevronDown, Clock } from "lucide-react"

export function Hero() {
  const whatsappLink = "https://wa.me/553534312488?text=Olá! Gostaria de fazer um pedido."

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/pizza-cover.png"
          alt="Pizza artesanal de forno à lenha"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-8 pt-32 pb-20 text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Urgency Badge */}
          {/* <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-primary/40 bg-card/60 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="text-primary text-sm font-semibold tracking-wide uppercase">
              Aberto agora - Pedidos até 23h
            </span>
          </div> */}

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight text-balance">
            <span className="text-foreground">A melhor pizza do</span>
            <br />
            <span className="text-primary">Sul de Minas</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty font-light">
            Massa artesanal com fermentação natural e forno à lenha tradicional
          </p>

          {/* Trust indicator */}
          <p className="text-sm text-muted-foreground/80 flex items-center justify-center gap-2">
            <Clock className="w-4 h-4" />
            Entrega em até 60 minutos
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center pt-6">
            <Button
              asChild
              size="lg"
              className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-10 py-7 rounded-full shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 hover:shadow-[#25D366]/40"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-6 h-6 mr-3" />
                Pedir Agora
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground font-semibold text-lg px-10 py-7 rounded-full transition-all duration-300 backdrop-blur-sm bg-background/30"
              onClick={() => document.getElementById('cardapio')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Cardápio
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-10 h-10 text-primary/40" />
        </div>
      </div>
    </section>
  )
}
