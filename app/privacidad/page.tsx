import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Política de Privacidad | Nio Arquitectura' }

export default function Privacidad() {
  return (
    <main className="bg-[#F8F7F3] min-h-screen">
      <div className="max-w-[720px] mx-auto px-6 py-32">
        <Link href="/" className="font-mono-label text-[#5C5A55] hover:text-[#8C7A6B] transition-colors">
          ← Volver
        </Link>
        <h1 className="font-display text-5xl text-[#1A1A18] mt-8 mb-16 tracking-tight">Política de Privacidad</h1>
        <div className="space-y-10 text-[#5C5A55] text-base leading-relaxed font-light">
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Responsable del tratamiento</h2>
            <p>Nio Arquitectura · davidbaobaobao@gmail.com · Madrid, España</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Datos que tratamos</h2>
            <p>Cuando utilizas el formulario de consulta, recopilamos los datos que nos facilitas voluntariamente: nombre completo, dirección de correo electrónico, número de teléfono (opcional) y mensaje.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Finalidad</h2>
            <p>Utilizamos tus datos exclusivamente para responder a tu consulta y, si procede, mantener comunicación profesional contigo en relación con un proyecto de arquitectura.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Base legal</h2>
            <p>El tratamiento se basa en tu consentimiento expreso al enviar el formulario, de conformidad con el artículo 6.1.a del Reglamento General de Protección de Datos (RGPD).</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Plazo de conservación</h2>
            <p>Conservamos tus datos durante un máximo de 12 meses desde la recepción de tu consulta. Si se inicia una relación contractual, el plazo se extiende conforme a la legislación aplicable.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Tus derechos</h2>
            <p>Tienes derecho a acceder, rectificar o suprimir tus datos, así como a limitar u oponerte a su tratamiento. Para ejercer estos derechos, escríbenos a davidbaobaobao@gmail.com.</p>
          </section>
          <section>
            <h2 className="font-mono-label text-[#1A1A18] mb-4">Seguridad</h2>
            <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a accesos no autorizados, pérdida o alteración.</p>
          </section>
        </div>
      </div>
    </main>
  )
}
