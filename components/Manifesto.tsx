'use client'
import useReveal from '@/hooks/useReveal'

const stats = [
  { number: '5',      label: 'Proyectos al año' },
  { number: '17',     label: 'Años de oficio' },
  { number: '38.500', label: 'M² entregados' },
  { number: '21',     label: 'Premios' },
]

export default function Manifesto() {
  const ref = useReveal()

  return (
    <section
      id="philosophy"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#F8F7F3] py-24 md:py-40 lg:py-56"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-12 lg:col-span-3 reveal" style={{ transitionDelay: '0ms' }}>
            <span className="font-mono-label text-[#5C5A55]">— Manifiesto</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2
              className="reveal font-display text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight max-w-5xl text-balance text-[#1A1A18]"
              style={{ transitionDelay: '100ms' }}
            >
              No construimos casas. Esculpimos el modo en que se vive en ellas.
            </h2>
            <p
              className="reveal mt-10 text-[#5C5A55] text-base md:text-lg leading-relaxed max-w-2xl font-light"
              style={{ transitionDelay: '200ms' }}
            >
              Nio nace en Madrid en 2008 con una convicción muy concreta: el lujo es la coherencia entre intención, oficio y materia. Trabajamos exclusivamente en residencias unifamiliares de alta gama, en un máximo de cinco proyectos simultáneos, con un equipo reducido de arquitectos, interioristas, paisajistas y artesanos elegidos uno a uno.
            </p>
          </div>
        </div>

        <div className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 border-t border-[#D5D2C9]">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal py-10 md:py-14 px-4 md:px-8 ${i > 0 ? 'border-l border-[#D5D2C9]' : ''}`}
              style={{ transitionDelay: `${300 + i * 80}ms` }}
            >
              <div className="font-display text-5xl md:text-6xl lg:text-7xl text-[#1A1A18] tracking-tight">
                {stat.number}
              </div>
              <div className="mt-4 font-mono-label text-[#5C5A55]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
