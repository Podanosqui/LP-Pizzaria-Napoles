"use client"

import { useEffect, useRef, useState } from "react"
import { Flame, Wheat, Award, Sparkles } from "lucide-react"

const features = [
  {
    icon: Wheat,
    title: "Massa Artesanal",
    description: "Fermentação natural para uma massa leve e saborosa"
  },
  {
    icon: Flame,
    title: "Forno à Lenha",
    description: "Cozimento tradicional que garante a crocância perfeita"
  },
  {
    icon: Award,
    title: "Receita Italiana",
    description: "Técnicas autênticas e exclusivas para um sabor inigualável"
  },
  {
    icon: Sparkles,
    title: "Ingredientes Premium",
    description: "Selecionamos os melhores ingredientes para cada pizza"
  }
]

export function Features() {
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
    <section ref={sectionRef} className="py-24 md:py-36">
      <div className="container mx-auto px-6 md:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">Nossos Diferenciais</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Por que somos <span className="text-primary">diferentes</span>
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
            Cada detalhe é pensado para oferecer a você a melhor experiência gastronômica
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className={`group p-10 rounded-3xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
