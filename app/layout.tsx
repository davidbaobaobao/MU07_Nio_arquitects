import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: 'Nio Arquitectura | Chalets de Lujo en Madrid',
  description: 'Estudio de arquitectura especializado en el diseño de residencias privadas de alta gama en Madrid. Un número limitado de proyectos al año, cada uno una obra única.',
  openGraph: {
    title: 'Nio Arquitectura | Chalets de Lujo en Madrid',
    description: 'Diseñamos un número limitado de residencias privadas al año. Cada casa es una pieza única.',
    locale: 'es_ES',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="grain min-h-screen bg-[#F8F7F3] text-[#1A1A18]">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1A1A18', color: '#F8F7F3',
              border: '1px solid #1A1A18', borderRadius: 0,
              fontFamily: 'var(--font-manrope)', fontSize: 13,
              letterSpacing: '0.02em',
            },
          }}
        />
      </body>
    </html>
  )
}
