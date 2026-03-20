import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { SocialProof } from "@/components/social-proof"
import { Features } from "@/components/features"
import { MenuPreview } from "@/components/menu-preview"
import { Ambience } from "@/components/ambience"
import { HowToOrder } from "@/components/how-to-order"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <MenuPreview />
        <section id="sobre">
          <Ambience />
        </section>
        <HowToOrder />
        <CTASection />
      </main>
      <section id="contato">
        <Footer />
      </section>
      <WhatsAppButton />
    </>
  )
}
