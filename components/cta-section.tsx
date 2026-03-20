"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Clock, Gift } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const whatsappLink = "https://wa.me/553534312488?text=Olá! Gostaria de fazer um pedido."

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 md:py-40 relative overflow-hidden">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className={`max-w-4xl mx-auto text-center space-y-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight text-balance">
            Sua pizza está esperando
          </h2>

          <p className="text-muted-foreground text-xl md:text-2xl max-w-2xl mx-auto font-light">
            Peça agora e receba em até <span className="text-primary font-semibold">60 minutos</span>
          </p>

          <div className="flex flex-col items-center gap-6 pt-4">
            <Button
              asChild
              size="lg"
              className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xl px-14 py-8 rounded-full shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 hover:shadow-[#25D366]/40"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-7 h-7 mr-3" />
                Fazer Pedido Agora
              </a>
            </Button>

            <div className="flex items-center gap-2 text-muted-foreground/70 text-sm">
              <Clock className="w-4 h-4" />
              <span>Atendimento até às 23h</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
