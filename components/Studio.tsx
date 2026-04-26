'use client'
import Image from 'next/image'
import { MapPin, Clock } from 'lucide-react'
import useReveal from '@/hooks/useReveal'

export default function Studio() {
  const ref = useReveal()

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="studio"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#1A1A18] text-[#F8F7F3] py-24 md:py-40 lg:py-48 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-10 md:gap-16 items-start">

          <div className="reveal col-span-12 lg:col-span-5 aspect-[4/5] relative overflow-hidden hover-zoom" style={{ transitionDelay: '0ms' }}>
            <Image
              src="https://images.pexels.com/photos/35399293/pexels-photo-35399293.jpeg"
              alt="Equipo de Nio Arquitectura en Madrid"
              fill
              className="object-cover grayscale"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pt-12">
            <span className="reveal font-mono-label text-[#F8F7F3]/60" style={{ transitionDelay: '100ms' }}>— Estudio</span>

            <h2
              className="reveal mt-6 font-display text-4xl md:text-5xl lg:text-6xl text-[#F8F7F3] leading-[1.05] tracking-tight"
              style={{ transitionDelay: '180ms' }}
            >
              Un equipo pequeño, deliberadamente.
            </h2>

            <p
              className="reveal mt-10 text-[#F8F7F3]/75 font-light max-w-xl text-base md:text-lg leading-relaxed"
              style={{ transitionDelay: '260ms' }}
            >
              Somos arquitectos, interioristas y paisajistas trabajando bajo el mismo techo en Madrid. Limitamos nuestra cartera a cinco encargos simultáneos para garantizar que cada residencia reciba la atención de los socios fundadores en cada decisión.
            </p>

            <div
              className="reveal mt-12 grid grid-cols-2 gap-8 max-w-md"
              style={{ transitionDelay: '340ms' }}
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={12} strokeWidth={1.5} className="text-[#8C7A6B]" />
                  <span className="font-mono-label text-[#F8F7F3]/60">Madrid</span>
                </div>
                <p className="text-[#F8F7F3]/85 font-light">Madrid, España</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={12} strokeWidth={1.5} className="text-[#8C7A6B]" />
                  <span className="font-mono-label text-[#F8F7F3]/60">Horario</span>
                </div>
                <p className="text-[#F8F7F3]/85 font-light">L–V · 9:00–17:00</p>
              </div>
            </div>

            <button
              onClick={() => scrollTo('#contact')}
              className="reveal mt-12 inline-block font-mono-label text-[#F8F7F3] border-b border-[#F8F7F3]/60 pb-2 underline-grow hover:text-[#8C7A6B] hover:border-[#8C7A6B] transition-colors duration-300"
              style={{ transitionDelay: '420ms' }}
            >
              Conocer el estudio →
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
