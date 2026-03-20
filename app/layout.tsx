import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: 'Pizzaria Nápoles | A Melhor Pizza do Sul de Minas',
  description: 'Experimente a autêntica pizza italiana com massa artesanal e forno à lenha. Ingredientes selecionados e receitas tradicionais de Nápoles. Peça pelo WhatsApp!',
  keywords: ['pizzaria', 'pizza', 'italiana', 'forno à lenha', 'Cambui', 'Camanducaia', 'Sul de Minas'],
  openGraph: {
    title: 'Pizzaria Nápoles | A Melhor Pizza do Sul de Minas',
    description: 'Experimente a autêntica pizza italiana com massa artesanal e forno à lenha.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1816',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
