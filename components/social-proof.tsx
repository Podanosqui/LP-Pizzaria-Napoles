"use client"

import { Star, Quote, Users, Award, ThumbsUp, StarHalf } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function SocialProof() {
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
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-card/50 border-y border-border/50"
    >
      <div className="container mx-auto px-6 md:px-8">
        <div className={`grid md:grid-cols-3 gap-12 md:gap-16 items-start transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Stats */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-2">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <p className="text-5xl md:text-6xl font-serif font-bold text-primary tracking-tight">+9.000</p>
            <p className="text-muted-foreground font-medium text-lg">Clientes satisfeitos</p>
          </div>

          {/* Rating */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-2">
              <Award className="w-8 h-8 text-primary" />
            </div>

            <div className="flex justify-center gap-1.5">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="w-7 h-7 fill-primary text-primary" />
              ))}

              <StarHalf className="w-7 h-7 fill-primary text-primary" />
            </div>

            <p className="text-muted-foreground font-bold text-lg">
              4.5 no Google
            </p>

            <p className="text-muted-foreground font-medium text-lg">
              + 1.100 avaliações
            </p>
          </div>

          {/* Testimonial */}
          <div className="relative text-center md:text-left bg-background/50 rounded-2xl p-8 border border-border/50">
            <Quote className="w-10 h-10 text-primary/20 absolute top-6 left-6" />
            <blockquote className="relative z-10 pt-8 md:pt-6 md:pl-8">
              <p className="text-foreground text-lg italic leading-relaxed">
                {"A melhor pizza que já comi! O sabor é incrível e o atendimento é impecável."}
              </p>
              <footer className="mt-5 flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <ThumbsUp className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-foreground font-medium">Maria Silva</p>
                  <p className="text-sm text-muted-foreground">Cliente desde 2018</p>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
