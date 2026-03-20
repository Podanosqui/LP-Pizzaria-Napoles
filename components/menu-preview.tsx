"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const pizzas = [
  {
    name: "Margherita",
    description: "Molho de tomate San Marzano, mozzarella de búfala, manjericão fresco e azeite extravirgem",
    image: "/images/pizza-margherita.jpg",
    price: "R$ 45"
  },
  {
    name: "Pepperoni",
    description: "Molho de tomate, mozzarella e pepperoni artesanal crocante",
    image: "/images/pizza-pepperoni.jpg",
    price: "R$ 52"
  },
  {
    name: "Quattro Formaggi",
    description: "Gorgonzola, mozzarella, parmesão e provolone",
    image: "/images/pizza-quattro-formaggi.jpg",
    price: "R$ 62"
  },
  {
    name: "Prosciutto e Rúcula",
    description: "Presunto de parma, rúcula selvagem, lascas de parmesão e azeite trufado",
    image: "/images/pizza-prosciutto.jpg",
    price: "R$ 68"
  },
  {
    name: "Calabresa Especial",
    description: "Calabresa artesanal, cebola caramelizada e mozzarella",
    image: "/images/pizza-calabresa.jpg",
    price: "R$ 42"
  },
  {
    name: "Portuguesa",
    description: "Presunto, ovos, cebola, pimentão, azeitonas e mozzarella",
    image: "/images/pizza-portuguesa.jpg",
    price: "R$ 48"
  }
]

export function MenuPreview() {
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
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="cardapio" ref={sectionRef} className="py-24 md:py-36 bg-card/50">
      <div className="container mx-auto px-6 md:px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">Cardápio</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Nossas <span className="text-primary">Pizzas</span>
          </h2>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
            Feitas com amor e ingredientes frescos todos os dias
          </p>
        </div>

        {/* Pizza Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-16">
          {pizzas.map((pizza, index) => (
            <div
              key={pizza.name}
              className={`group relative overflow-hidden rounded-3xl bg-background border border-border/50 transition-all duration-500 hover:border-primary/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={pizza.image}
                  alt={pizza.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                      {pizza.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                      {pizza.description}
                    </p>
                  </div>
                  {/* <p className="text-primary font-bold text-lg whitespace-nowrap ml-4">
                    {pizza.price}
                  </p> */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-10 py-7 rounded-full shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Link href="/cardapio">
              Ver Cardápio Completo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-10 py-7 rounded-full shadow-xl shadow-[#25D366]/20 transition-all duration-300 hover:scale-105"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Pedir pelo WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
