import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Aviso Legal | Nio Arquitectura' }

export default function AvisoLegal() {
  return (
    <main className="bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[720px] mx-auto px-6 py-32">
        <Link href="/" className="font-mono-label text-[#5C5A55] hover:text-[#8C7A6B] transition-colors">
          ← Volver
        </Link>
        <h1 className="font-display text-5xl text-[#1A1A18] mt-8 mb-16 tracking-tight">Aviso Legal</h1>
        <div className="space-y-10 text-[#5C5A55] text-base leading-relaxed font-light">
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Titular</h2>
            <p>Nio Arquitectura · davidbaobaobao@gmail.com · Madrid, España</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Objeto</h2>
            <p>Este aviso legal regula el uso del sitio web de Nio Arquitectura, de conformidad con la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE).</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Propiedad intelectual</h2>
            <p>Todos los contenidos de este sitio —textos, imágenes, fotografías, diseño gráfico, código fuente y demás elementos— son propiedad de Nio Arquitectura. Queda prohibida su reproducción, distribución o comunicación pública sin autorización expresa y por escrito.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Responsabilidad</h2>
            <p>Nio Arquitectura no garantiza la disponibilidad continua del sitio ni se responsabiliza de los daños derivados de interrupciones técnicas o contenido de terceros enlazados.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Legislación aplicable</h2>
            <p>Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Madrid.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
