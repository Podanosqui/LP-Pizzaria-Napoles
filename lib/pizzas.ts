export interface Pizza {
  id: string
  name: string
  description: string
  category: "tradicional" | "especial" | "premium" | "doce"
  price: {
    broto: number
    media: number
    grande?: number
  }
  image?: string
  isNew?: boolean
  isPopular?: boolean
}

export const categories = {
  tradicional: { label: "Tradicionais", description: "Os clássicos que você ama" },
  especial: { label: "Especiais", description: "Combinações exclusivas da casa" },
  premium: { label: "Premium", description: "Ingredientes nobres e selecionados" },
  doce: { label: "Doces", description: "Para adoçar sua refeição" }
}

export const pizzas: Pizza[] = [
  // TRADICIONAIS
  {
    id: "margherita",
    name: "Margherita",
    description: "Molho de tomate San Marzano, mozzarella de búfala, manjericão fresco e azeite extravirgem",
    category: "tradicional",
    price: { broto: 45, media: 55, grande: 70 },
    image: "/images/pizza-margherita.jpg",
    isPopular: true
  },
  {
    id: "calabresa",
    name: "Calabresa",
    description: "Calabresa artesanal fatiada, cebola e mozzarella",
    category: "tradicional",
    price: { broto: 42, media: 52, grande: 65 },
    image: "/images/pizza-calabresa.jpg",
    isPopular: true
  },
  {
    id: "mussarela",
    name: "Mussarela",
    description: "Generosa camada de mozzarella, tomate e orégano",
    category: "tradicional",
    price: { broto: 40, media: 50, grande: 62 }
  },
  {
    id: "portuguesa",
    name: "Portuguesa",
    description: "Presunto, ovos, cebola, pimentão, azeitonas pretas e mozzarella",
    category: "tradicional",
    price: { broto: 48, media: 58, grande: 72 },
    image: "/images/pizza-portuguesa.jpg"
  },
  {
    id: "frango-catupiry",
    name: "Frango com Catupiry",
    description: "Frango desfiado temperado e catupiry cremoso",
    category: "tradicional",
    price: { broto: 46, media: 56, grande: 70 },
    isPopular: true
  },
  {
    id: "bacon",
    name: "Bacon",
    description: "Bacon crocante, mozzarella e molho de tomate",
    category: "tradicional",
    price: { broto: 44, media: 54, grande: 68 }
  },
  {
    id: "napolitana",
    name: "Napolitana",
    description: "Molho de tomate, mozzarella, tomate fatiado, parmesão e manjericão",
    category: "tradicional",
    price: { broto: 44, media: 54, grande: 68 }
  },
  {
    id: "quatro-queijos-trad",
    name: "Quatro Queijos",
    description: "Mozzarella, provolone, catupiry e parmesão",
    category: "tradicional",
    price: { broto: 48, media: 58, grande: 72 }
  },
  {
    id: "palmito",
    name: "Palmito",
    description: "Palmito de qualidade, mozzarella e azeitonas",
    category: "tradicional",
    price: { broto: 46, media: 56, grande: 70 }
  },
  {
    id: "atum",
    name: "Atum",
    description: "Atum sólido, cebola, azeitonas e mozzarella",
    category: "tradicional",
    price: { broto: 48, media: 58, grande: 72 }
  },
  {
    id: "milho",
    name: "Milho",
    description: "Milho verde, mozzarella e catupiry",
    category: "tradicional",
    price: { broto: 42, media: 52, grande: 65 }
  },
  {
    id: "alho",
    name: "Alho",
    description: "Mozzarella, alho dourado e azeite de ervas",
    category: "tradicional",
    price: { broto: 42, media: 52, grande: 65 }
  },
  {
    id: "vegetariana",
    name: "Vegetariana",
    description: "Brócolis, palmito, milho, ervilha, tomate e mozzarella",
    category: "tradicional",
    price: { broto: 46, media: 56, grande: 70 }
  },
  {
    id: "lombinho",
    name: "Lombinho",
    description: "Lombinho canadense, mozzarella e catupiry",
    category: "tradicional",
    price: { broto: 46, media: 56, grande: 70 }
  },
  {
    id: "baiana",
    name: "Baiana",
    description: "Calabresa, pimenta, cebola e mozzarella",
    category: "tradicional",
    price: { broto: 44, media: 54, grande: 68 }
  },

  // ESPECIAIS
  {
    id: "pepperoni",
    name: "Pepperoni",
    description: "Pepperoni artesanal importado, mozzarella e molho de tomate especial",
    category: "especial",
    price: { broto: 52, media: 65, grande: 82 },
    image: "/images/pizza-pepperoni.jpg",
    isPopular: true
  },
  {
    id: "calabresa-acebolada",
    name: "Calabresa Acebolada Especial",
    description: "Calabresa nobre, cebola caramelizada no vinho tinto e mozzarella",
    category: "especial",
    price: { broto: 50, media: 62, grande: 78 }
  },
  {
    id: "camarao",
    name: "Camarão",
    description: "Camarões salteados, catupiry, alho e ervas finas",
    category: "especial",
    price: { broto: 58, media: 72, grande: 90 }
  },
  {
    id: "frango-bacon",
    name: "Frango com Bacon",
    description: "Frango desfiado, bacon crocante, catupiry e cebola crispy",
    category: "especial",
    price: { broto: 50, media: 62, grande: 78 }
  },
  {
    id: "strogonoff",
    name: "Strogonoff de Carne",
    description: "Carne em cubos ao molho strogonoff, batata palha e mozzarella",
    category: "especial",
    price: { broto: 52, media: 65, grande: 82 }
  },
  {
    id: "bolonhesa",
    name: "Bolonhesa",
    description: "Carne moída ao molho bolonhesa caseiro e mozzarella",
    category: "especial",
    price: { broto: 48, media: 60, grande: 75 }
  },
  {
    id: "siciliana",
    name: "Siciliana",
    description: "Champignon, bacon, cebola, mozzarella e catupiry",
    category: "especial",
    price: { broto: 52, media: 65, grande: 82 }
  },
  {
    id: "mexicana",
    name: "Mexicana",
    description: "Carne moída temperada, pimentão, jalapeño, cebola roxa e sour cream",
    category: "especial",
    price: { broto: 52, media: 65, grande: 82 }
  },
  {
    id: "carne-seca",
    name: "Carne Seca",
    description: "Carne seca desfiada, catupiry, cebola roxa e coentro",
    category: "especial",
    price: { broto: 55, media: 68, grande: 85 }
  },
  {
    id: "toscana",
    name: "Toscana",
    description: "Linguiça toscana fatiada, pimentão, cebola e mozzarella",
    category: "especial",
    price: { broto: 48, media: 60, grande: 75 }
  },
  {
    id: "nordestina",
    name: "Nordestina",
    description: "Carne de sol desfiada, queijo coalho, cebola roxa e manteiga de garrafa",
    category: "especial",
    price: { broto: 55, media: 68, grande: 85 },
    isNew: true
  },
  {
    id: "caprese",
    name: "Caprese",
    description: "Tomate cereja, mozzarella de búfala, manjericão e redução de balsâmico",
    category: "especial",
    price: { broto: 50, media: 62, grande: 78 }
  },
  {
    id: "cinco-queijos",
    name: "Cinco Queijos",
    description: "Mozzarella, provolone, gorgonzola, catupiry e parmesão",
    category: "especial",
    price: { broto: 52, media: 65, grande: 82 }
  },
  {
    id: "escarola-bacon",
    name: "Escarola com Bacon",
    description: "Escarola refogada, bacon, alho dourado e mozzarella",
    category: "especial",
    price: { broto: 48, media: 60, grande: 75 }
  },
  {
    id: "peito-peru",
    name: "Peito de Peru",
    description: "Peito de peru defumado, cream cheese e mozzarella",
    category: "especial",
    price: { broto: 50, media: 62, grande: 78 }
  },

  // PREMIUM
  {
    id: "quattro-formaggi",
    name: "Quattro Formaggi",
    description: "Gorgonzola DOP, mozzarella de búfala, parmesão 24 meses e provolone defumado",
    category: "premium",
    price: { broto: 62, media: 78, grande: 98 },
    image: "/images/pizza-quattro-formaggi.jpg",
    isPopular: true
  },
  {
    id: "prosciutto-rucola",
    name: "Prosciutto e Rúcula",
    description: "Presunto de Parma, rúcula selvagem, lascas de parmesão e azeite trufado",
    category: "premium",
    price: { broto: 68, media: 85, grande: 105 },
    image: "/images/pizza-prosciutto.jpg"
  },
  {
    id: "filé-mignon",
    name: "Filé Mignon",
    description: "Filé mignon grelhado em fatias, cebola caramelizada, rúcula e molho madeira",
    category: "premium",
    price: { broto: 72, media: 90, grande: 115 }
  },
  {
    id: "salmao",
    name: "Salmão Defumado",
    description: "Salmão defumado, cream cheese, alcaparras e dill",
    category: "premium",
    price: { broto: 75, media: 95, grande: 120 }
  },
  {
    id: "burrata",
    name: "Burrata",
    description: "Burrata cremosa, tomate cereja confitado, pesto de manjericão e rúcula",
    category: "premium",
    price: { broto: 70, media: 88, grande: 110 },
    isNew: true
  },
  {
    id: "tartufo",
    name: "Tartufo",
    description: "Creme de cogumelos, mozzarella, parmesão e azeite trufado negro",
    category: "premium",
    price: { broto: 78, media: 98, grande: 125 }
  },
  {
    id: "diavola",
    name: "Diavola",
    description: "Salame picante italiano, pimenta calabresa, mozzarella e mel",
    category: "premium",
    price: { broto: 65, media: 82, grande: 102 }
  },
  {
    id: "carbonara",
    name: "Carbonara",
    description: "Guanciale, gema de ovo, pecorino romano e pimenta preta",
    category: "premium",
    price: { broto: 68, media: 85, grande: 105 }
  },
  {
    id: "bresaola",
    name: "Bresaola",
    description: "Bresaola italiana, rúcula, lascas de grana padano e limão siciliano",
    category: "premium",
    price: { broto: 72, media: 90, grande: 115 }
  },
  {
    id: "funghi",
    name: "Funghi Misti",
    description: "Mix de cogumelos nobres (shimeji, shitake, paris), alho, tomilho e mozzarella",
    category: "premium",
    price: { broto: 65, media: 82, grande: 102 }
  },

  // DOCES
  {
    id: "chocolate",
    name: "Chocolate",
    description: "Chocolate ao leite derretido com granulado belga",
    category: "doce",
    price: { broto: 42, media: 52 },
    isPopular: true
  },
  {
    id: "prestígio",
    name: "Prestígio",
    description: "Chocolate ao leite, coco ralado e leite condensado",
    category: "doce",
    price: { broto: 44, media: 55 }
  },
  {
    id: "romeu-julieta",
    name: "Romeu e Julieta",
    description: "Goiabada cascão e queijo minas derretido",
    category: "doce",
    price: { broto: 44, media: 55 }
  },
  {
    id: "banana-caramelizada",
    name: "Banana Caramelizada",
    description: "Banana em rodelas com canela, açúcar e chocolate",
    category: "doce",
    price: { broto: 44, media: 55 }
  },
  {
    id: "churros",
    name: "Churros",
    description: "Doce de leite, chocolate e canela",
    category: "doce",
    price: { broto: 44, media: 55 }
  },
  {
    id: "morango-nutella",
    name: "Morango com Nutella",
    description: "Morangos frescos, Nutella e leite condensado",
    category: "doce",
    price: { broto: 48, media: 60 },
    isNew: true
  },
  {
    id: "brigadeiro",
    name: "Brigadeiro",
    description: "Brigadeiro cremoso com granulado e leite condensado",
    category: "doce",
    price: { broto: 44, media: 55 }
  },
  {
    id: "sensacao",
    name: "Sensação",
    description: "Chocolate ao leite com morangos e creme de morango",
    category: "doce",
    price: { broto: 46, media: 58 }
  },
  {
    id: "abacaxi-canela",
    name: "Abacaxi com Canela",
    description: "Abacaxi caramelizado, canela e leite condensado",
    category: "doce",
    price: { broto: 42, media: 52 }
  },
  {
    id: "doce-leite",
    name: "Doce de Leite",
    description: "Doce de leite cremoso com coco ralado",
    category: "doce",
    price: { broto: 42, media: 52 }
  }
]

export function getPizzasByCategory(category: Pizza["category"]) {
  return pizzas.filter(pizza => pizza.category === category)
}

export function getPizzaById(id: string) {
  return pizzas.find(pizza => pizza.id === id)
}

export function searchPizzas(query: string) {
  const lowerQuery = query.toLowerCase()
  return pizzas.filter(
    pizza =>
      pizza.name.toLowerCase().includes(lowerQuery) ||
      pizza.description.toLowerCase().includes(lowerQuery)
  )
}
