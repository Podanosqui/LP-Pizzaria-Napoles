"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const images = [
  {
    src: "/images/restaurant-interior.jpg",
    alt: "Interior aconchegante do restaurante"
  },
  {
    src: "/images/wood-fired-oven.jpg",
    alt: "Forno à lenha tradicional"
  },
  {
    src: "/images/family-dining.jpg",
    alt: "Família jantando no restaurante"
  }
]

export function Ambience() {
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
    <section ref={sectionRef} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className={`space-y-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Uma experiência <span className="text-primary">inesquecível</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Na Pizzaria Nápoles, acreditamos que uma boa refeição vai além do sabor. É sobre criar memórias com quem você ama.
              </p>
              <p>
                Nosso ambiente acolhedor e familiar foi pensado para proporcionar momentos especiais, seja um jantar romântico, uma reunião em família ou uma celebração entre amigos.
              </p>
              <p>
                Venha conhecer nosso espaço e deixe-se encantar pela atmosfera italiana autêntica.
              </p>
            </div>
          </div>

          {/* Image Grid */}
          <div className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <Image
                  src={images[1].src}
                  alt={images[1].alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="pt-8">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src={images[2].src}
                  alt={images[2].alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
