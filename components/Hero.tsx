'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => {
      if (!mediaRef.current) return
      const y = window.scrollY
      mediaRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.08)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative h-[100svh] min-h-[680px] bg-[#1A1A18] overflow-hidden">
      <div ref={mediaRef} className="absolute inset-0 will-change-transform" style={{ transform: 'translate3d(0,0,0) scale(1.08)' }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/hero.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-black/55" />

      <div className="relative h-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col justify-between py-8 md:py-12">
        <div className="flex items-start justify-between pt-24 md:pt-28">
          <span className="font-mono-label text-[#F8F7F3]/85">Estudio · Madrid · Desde 2008</span>
          <span className="font-mono-label text-[#F8F7F3]/60 hidden md:block">40°25′N · 3°41′W</span>
        </div>

        <div className="pb-8 md:pb-12">
          <h1 className="font-display text-[14vw] sm:text-[10vw] md:text-[8.5vw] lg:text-[7vw] leading-[0.92] text-[#F8F7F3] tracking-tight">
            {mounted && (
              <>
                <span className="block split-line">
                  <span style={{ animationDelay: '0.05s' }}>Arquitectura</span>
                </span>
                <span className="block split-line italic text-[#EAE8E3]">
                  <span style={{ animationDelay: '0.25s' }}>habitada por</span>
                </span>
                <span className="block split-line">
                  <span style={{ animationDelay: '0.45s' }}>la luz.</span>
                </span>
              </>
            )}
          </h1>

          <p className="mt-8 text-[#F8F7F3]/85 max-w-xl font-light text-base md:text-lg leading-relaxed">
            Diseñamos un número limitado de residencias privadas al año. Cada casa es una pieza única, fabricada a medida en diálogo con su lugar y con sus habitantes.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo('#contact')}
              className="font-mono-label bg-[#F8F7F3] text-[#1A1A18] px-8 py-4 hover:bg-[#8C7A6B] hover:text-[#F8F7F3] transition-colors duration-300"
            >
              Iniciar un proyecto
            </button>
            <button
              onClick={() => scrollTo('#work')}
              className="font-mono-label text-[#F8F7F3] border border-[#F8F7F3]/60 px-8 py-4 hover:bg-[#F8F7F3]/10 transition-colors duration-300"
            >
              Ver obra reciente
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollTo('#philosophy')}
        className="absolute bottom-8 right-8 md:right-16 text-[#F8F7F3]/60 hidden md:flex flex-col items-center gap-2"
        aria-label="Desplazarse hacia abajo"
      >
        <ArrowDown size={20} strokeWidth={1} className="animate-bounce" />
      </button>
    </section>
  )
}
