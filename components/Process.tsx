'use client'
import useReveal from '@/hooks/useReveal'

const steps = [
  {
    number: '01',
    name: 'Conversación',
    description: 'Comenzamos con un diálogo íntimo. Escuchamos cómo vive el cliente, qué heredan sus rutinas, qué silencios necesita.',
  },
  {
    number: '02',
    name: 'Lugar',
    description: 'Visitamos el emplazamiento en distintas horas y estaciones. La casa nace del lugar, no se le impone.',
  },
  {
    number: '03',
    name: 'Anteproyecto',
    description: 'Materializamos la visión en maquetas físicas, planos y muestras de materia. Aquí se decide la atmósfera de cada estancia.',
  },
  {
    number: '04',
    name: 'Construcción',
    description: 'Coordinamos directamente a los artesanos. Cada pieza —carpintería, piedra, herraje— se prototipa y se aprueba in situ.',
  },
  {
    number: '05',
    name: 'Habitar',
    description: 'Acompañamos los primeros doce meses de uso. La casa se entrega, pero el oficio continúa.',
  },
]

export default function Process() {
  const ref = useReveal()

  return (
    <section
      id="process"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#EAE8E3] py-24 md:py-40 lg:py-48"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">

        <div className="grid grid-cols-12 gap-y-10 mb-20 md:mb-28">
          <div className="col-span-12 lg:col-span-3 reveal" style={{ transitionDelay: '0ms' }}>
            <span className="font-mono-label text-[#5C5A55]">— Proceso</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2
              className="reveal font-display text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-[#1A1A18] text-balance"
              style={{ transitionDelay: '100ms' }}
            >
              Un método pausado, en cinco actos.
            </h2>
          </div>
        </div>

        <div className="space-y-0">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="reveal col-span-12 grid grid-cols-12 items-start gap-6 md:gap-10 border-t border-[#1A1A18]/15 py-10 md:py-14 hover:bg-[#F8F7F3]/40 transition-colors duration-500"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="col-span-2 md:col-span-2">
                <span className="font-display text-3xl md:text-5xl text-[#8C7A6B]">{step.number}</span>
              </div>
              <div className="col-span-10 md:col-span-4">
                <span className="font-display text-3xl md:text-4xl text-[#1A1A18]">{step.name}</span>
              </div>
              <div className="col-span-12 md:col-span-6">
                <p className="text-base md:text-lg text-[#5C5A55] font-light leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
          <div className="col-span-12 border-t border-[#1A1A18]/15" />
        </div>

      </div>
    </section>
  )
}
