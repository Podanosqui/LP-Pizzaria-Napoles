"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { pizzas, categories, type Pizza } from "@/lib/pizzas"
import { Search, MessageCircle, ChevronLeft, ChevronRight, Sparkles, Flame, ArrowLeft } from "lucide-react"

const ITEMS_PER_PAGE = 12

export function MenuContent() {
  const [activeCategory, setActiveCategory] = useState<Pizza["category"] | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const whatsappLink = "https://wa.me/553534312488?text=Olá! Gostaria de fazer um pedido."

  const filteredPizzas = useMemo(() => {
    let result = pizzas

    if (activeCategory !== "all") {
      result = result.filter(pizza => pizza.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        pizza =>
          pizza.name.toLowerCase().includes(query) ||
          pizza.description.toLowerCase().includes(query)
      )
    }

    return result
  }, [activeCategory, searchQuery])

  const totalPages = Math.ceil(filteredPizzas.length / ITEMS_PER_PAGE)
  const paginatedPizzas = filteredPizzas.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleCategoryChange = (category: Pizza["category"] | "all") => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="container mx-auto px-6 md:px-8">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao início
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-4">Cardápio Completo</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Nossas <span className="text-primary">Pizzas</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
            Mais de 50 sabores feitos com ingredientes frescos e muito amor
          </p>
        </div>

        {/* Search and filters */}
        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar pizza..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-12 py-6 text-lg rounded-full bg-card border-border/50 focus:border-primary"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              variant={activeCategory === "all" ? "default" : "outline"}
              onClick={() => handleCategoryChange("all")}
              className={`rounded-full px-6 ${activeCategory === "all" ? "bg-primary text-primary-foreground" : "border-border/50"}`}
            >
              Todas ({pizzas.length})
            </Button>
            {(Object.keys(categories) as Pizza["category"][]).map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-full px-6 ${activeCategory === cat ? "bg-primary text-primary-foreground" : "border-border/50"}`}
              >
                {categories[cat].label} ({pizzas.filter(p => p.category === cat).length})
              </Button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-center text-muted-foreground mb-8">
          {filteredPizzas.length === 0
            ? "Nenhuma pizza encontrada"
            : `Mostrando ${paginatedPizzas.length} de ${filteredPizzas.length} pizzas`}
        </p>

        {/* Pizza Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12">
          {paginatedPizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded-full border-border/50"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-full w-10 h-10 ${currentPage === page ? "bg-primary text-primary-foreground" : ""}`}
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="rounded-full border-border/50"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">Escolheu sua pizza favorita?</p>
          <Button
            asChild
            size="lg"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-10 py-7 rounded-full shadow-xl shadow-[#25D366]/20 transition-all duration-300 hover:scale-105"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-6 h-6 mr-3" />
              Fazer Pedido pelo WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

function PizzaCard({ pizza }: { pizza: Pizza }) {
  const whatsappLink = `https://wa.me/553534312488?text=Olá! Gostaria de fazer um pedido."?text=Olá! Gostaria de pedir a pizza ${pizza.name}.`
  const hasImage = pizza.image

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
      {/* Image or placeholder */}
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {hasImage ? (
          <Image
            src={pizza.image!}
            alt={pizza.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl opacity-30">🍕</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-60" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {pizza.isNew && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/90 text-accent-foreground text-xs font-semibold">
              <Sparkles className="w-3 h-3" />
              Novo
            </span>
          )}
          {pizza.isPopular && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
              <Flame className="w-3 h-3" />
              Popular
            </span>
          )}
        </div>

        {/* Category badge */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-sm text-foreground text-xs font-medium capitalize">
          {categories[pizza.category].label}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
          {pizza.name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {pizza.description}
        </p>

        {/* Prices */}
        <div className="flex items-center gap-3 mb-4 text-sm">
          <div className="text-center">
            <p className="text-muted-foreground text-xs">Broto</p>
            <p className="text-primary font-bold">R$ {pizza.price.broto}</p>
          </div>
          <div className="h-6 w-px bg-border" />
          <div className="text-center">
            <p className="text-muted-foreground text-xs">Média</p>
            <p className="text-primary font-bold">R$ {pizza.price.media}</p>
          </div>
          {pizza.price.grande && (
            <>
              <div className="h-6 w-px bg-border" />
              <div className="text-center">
                <p className="text-muted-foreground text-xs">Grande</p>
                <p className="text-primary font-bold">R$ {pizza.price.grande}</p>
              </div>
            </>
          )}
        </div>

        {/* Order button */}
        <Button
          asChild
          className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full transition-all duration-300"
        >
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-4 h-4 mr-2" />
            Pedir
          </a>
        </Button>
      </div>
    </div>
  )
}
