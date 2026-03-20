"use client"

import { useEffect, useRef, useState } from "react"
import { Pizza, MessageCircle, Home } from "lucide-react"

const steps = [
  {
    icon: Pizza,
    step: "01",
    title: "Escolha sua pizza",
    description: "Navegue pelo nosso cardápio e escolha suas pizzas favoritas"
  },
  {
    icon: MessageCircle,
    step: "02",
    title: "Clique no WhatsApp",
    description: "Envie seu pedido diretamente pelo WhatsApp"
  },
  {
    icon: Home,
    step: "03",
    title: "Receba em casa",
    description: "Aguarde e receba sua pizza quentinha na sua porta"
  }
]

export function HowToOrder() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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
    <section ref={sectionRef} className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Como <span className="text-primary">pedir</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Simples, rápido e delicioso
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
          {steps.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className={`relative text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-px bg-border" />
                )}
                
                {/* Step number */}
                <div className="relative z-10 inline-flex items-center justify-center w-24 h-24 rounded-full bg-background border-2 border-primary mb-6">
                  <Icon className="w-10 h-10 text-primary" />
                </div>
                
                <span className="block text-primary font-medium text-sm mb-2 tracking-wider">
                  PASSO {item.step}
                </span>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
