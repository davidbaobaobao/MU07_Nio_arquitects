'use client'
import { useState } from 'react'
import { toast } from 'sonner'
import useReveal from '@/hooks/useReveal'

type FormData = {
  name: string
  email: string
  phone: string
  location: string
  project_type: string
  budget: string
  message: string
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="col-span-2 md:col-span-1 block">
      <span className="font-mono-label text-[#5C5A55] mb-1 block">
        {label}{required ? ' *' : ''}
      </span>
      {children}
    </label>
  )
}

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', location: '', project_type: '', budget: '', message: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      toast.success('Gracias. Te responderemos personalmente en menos de 48 horas.')
      setForm({ name: '', email: '', phone: '', location: '', project_type: '', budget: '', message: '' })
    } catch {
      toast.error('No hemos podido enviar tu consulta. Escríbenos a davidbaobaobao@gmail.com')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#F8F7F3] py-24 md:py-40 lg:py-48"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-10 md:gap-16 items-start">

          <div className="reveal col-span-12 lg:col-span-5" style={{ transitionDelay: '0ms' }}>
            <span className="font-mono-label text-[#5C5A55]">— Consulta privada</span>
            <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl text-[#1A1A18] leading-[1.05] tracking-tight">
              Comencemos una conversación.
            </h2>
            <p className="mt-8 text-[#5C5A55] font-light text-base md:text-lg leading-relaxed max-w-md">
              Aceptamos un número limitado de proyectos al año. Cuéntanos sobre tu lugar, tu programa y tus tiempos. Respondemos personalmente en menos de 48 horas.
            </p>

            <div className="mt-12 space-y-6">
              <div>
                <div className="font-mono-label text-[#5C5A55] mb-1">Madrid</div>
                <p className="text-[#1A1A18] font-light">Madrid, España</p>
              </div>
              <div>
                <div className="font-mono-label text-[#5C5A55] mb-1">Email</div>
                <a
                  href="mailto:davidbaobaobao@gmail.com"
                  className="font-display text-2xl text-[#1A1A18] underline-grow"
                >
                  davidbaobaobao@gmail.com
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="reveal col-span-12 lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-8"
            style={{ transitionDelay: '150ms' }}
          >
            <Field label="Nombre completo" required>
              <input
                type="text"
                className="nio-input"
                placeholder="Sara García"
                value={form.name}
                onChange={set('name')}
                required
              />
            </Field>

            <Field label="Correo electrónico" required>
              <input
                type="email"
                className="nio-input"
                placeholder="sara@ejemplo.com"
                value={form.email}
                onChange={set('email')}
                required
              />
            </Field>

            <Field label="Teléfono">
              <input
                type="tel"
                className="nio-input"
                placeholder="+34 612 345 678"
                value={form.phone}
                onChange={set('phone')}
              />
            </Field>

            <Field label="Ubicación del solar">
              <input
                type="text"
                className="nio-input"
                placeholder="La Moraleja, Madrid"
                value={form.location}
                onChange={set('location')}
              />
            </Field>

            <Field label="Tipología">
              <select className="nio-input" value={form.project_type} onChange={set('project_type')}>
                <option value="">Seleccionar</option>
                <option>Chalet — obra nueva</option>
                <option>Villa frente al mar</option>
                <option>Reforma integral</option>
                <option>Mansión privada</option>
                <option>Refugio alpino</option>
                <option>Otro</option>
              </select>
            </Field>

            <Field label="Presupuesto">
              <select className="nio-input" value={form.budget} onChange={set('budget')}>
                <option value="">Seleccionar</option>
                <option>1 – 3 M €</option>
                <option>3 – 7 M €</option>
                <option>7 – 15 M €</option>
                <option>+ 15 M €</option>
                <option>Por definir</option>
              </select>
            </Field>

            <label className="col-span-2 block">
              <span className="font-mono-label text-[#5C5A55] mb-1 block">Mensaje *</span>
              <textarea
                className="nio-input"
                placeholder="Cuéntanos sobre tu proyecto, el lugar, y lo que buscas..."
                value={form.message}
                onChange={set('message')}
                required
              />
            </label>

            <div className="col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <span className="font-mono-label text-[#5C5A55]/80">
                Tu información se trata con absoluta confidencialidad. * Campos obligatorios
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="font-mono-label bg-[#1A1A18] text-[#F8F7F3] px-10 py-4 hover:bg-[#8C7A6B] transition-colors duration-500 disabled:opacity-50 whitespace-nowrap"
              >
                {submitting ? 'Enviando…' : 'Enviar consulta'}
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  )
}
