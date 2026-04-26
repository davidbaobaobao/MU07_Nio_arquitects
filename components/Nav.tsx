'use client'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navItems = [
  { id: 'work',       label: 'Obra',      href: '#work' },
  { id: 'philosophy', label: 'Filosofía', href: '#philosophy' },
  { id: 'process',    label: 'Proceso',   href: '#process' },
  { id: 'studio',     label: 'Estudio',   href: '#studio' },
  { id: 'contact',    label: 'Contacto',  href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'bg-[#F8F7F3]/85 backdrop-blur-xl border-b border-[#D5D2C9]/60'
          : 'bg-transparent'
      }`}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-24">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-display text-2xl md:text-3xl tracking-tight text-[#1A1A18]"
            >
              Nio<span className="text-[#8C7A6B]">.</span>
              <span className="font-mono-label ml-3 text-[#5C5A55] hidden sm:inline align-middle">
                Arquitectura
              </span>
            </button>

            <nav className="hidden lg:flex items-center gap-10">
              {navItems.map((it) => (
                <button
                  key={it.id}
                  onClick={() => scrollTo(it.href)}
                  className="font-mono-label text-[#1A1A18] hover:text-[#8C7A6B] transition-colors duration-300 underline-grow"
                >
                  {it.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4 md:gap-6">
              <button
                onClick={() => scrollTo('#contact')}
                className="hidden md:inline-flex font-mono-label bg-[#1A1A18] text-[#F8F7F3] px-6 py-3 hover:bg-[#8C7A6B] transition-colors duration-300"
              >
                Consulta privada
              </button>
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden p-2 -mr-2 text-[#1A1A18]"
                aria-label="Menú"
              >
                {open ? <X size={22} strokeWidth={1.2} /> : <Menu size={22} strokeWidth={1.2} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 bg-[#F8F7F3] transition-transform duration-500 lg:hidden ${
        open ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="pt-28 px-8 flex flex-col gap-8">
          {navItems.map((it) => (
            <button
              key={it.id}
              onClick={() => scrollTo(it.href)}
              className="font-display text-4xl text-[#1A1A18] border-b border-[#D5D2C9] pb-6 text-left"
            >
              {it.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('#contact')}
            className="mt-4 font-mono-label bg-[#1A1A18] text-[#F8F7F3] px-6 py-4 text-center"
          >
            Consulta privada
          </button>
        </div>
      </div>
    </>
  )
}
