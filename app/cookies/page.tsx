import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Política de Cookies | Nio Arquitectura' }

export default function Cookies() {
  return (
    <main className="bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[720px] mx-auto px-6 py-32">
        <Link href="/" className="font-mono-label text-[#5C5A55] hover:text-[#8C7A6B] transition-colors">
          ← Volver
        </Link>
        <h1 className="font-display text-5xl text-[#1A1A18] mt-8 mb-16 tracking-tight">Política de Cookies</h1>
        <div className="space-y-10 text-[#5C5A55] text-base leading-relaxed font-light">
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Uso de cookies</h2>
            <p>Este sitio web no utiliza cookies de rastreo, analítica ni publicidad. No recogemos datos de navegación mediante cookies de terceros.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Cookies técnicas</h2>
            <p>El sitio puede utilizar cookies técnicas estrictamente necesarias para su correcto funcionamiento —como la gestión de sesión o preferencias de idioma. Estas cookies no requieren consentimiento adicional según la normativa vigente (LSSI-CE y RGPD).</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Gestión de cookies</h2>
            <p>Puedes configurar o desactivar las cookies desde las preferencias de tu navegador. Ten en cuenta que desactivar cookies técnicas puede afectar al funcionamiento del sitio.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Contacto</h2>
            <p>Si tienes alguna pregunta sobre esta política, escríbenos a davidbaobaobao@gmail.com.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
