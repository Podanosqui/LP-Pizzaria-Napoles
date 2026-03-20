import { MapPin, Clock, Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  const whatsappLink = "https://wa.me/553534312488?text=Olá! Gostaria de fazer um pedido."
  const instagramLink = "https://www.instagram.com/napolespizzaria__/"

  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-serif text-2xl font-bold text-primary mb-4">
              Pizzaria Nápoles
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Tradição italiana com sabor brasileiro desde 1997. A melhor pizza do Sul de Minas.
            </p>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Endereços
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <p className="font-medium text-foreground">Cambui</p>
                <p className="text-sm">Av. do Carmo, 67</p>
              </li>
              <li>
                <p className="font-medium text-foreground">Camanducaia</p>
                <p className="text-sm">Praça Sen. Francisco Escobar, 135</p>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Horários
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li className="flex justify-between">
                <span>Todos os dias</span>
                <span>18h - 23h</span>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">
              Contato
            </h4>
            <div className="flex gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white hover:opacity-90 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Pizzaria Nápoles. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
