'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

const layoutClass = (i: number) => {
  const patterns = [
    'col-span-12 md:col-span-8 md:row-span-2 aspect-[4/5] md:aspect-[5/6]',
    'col-span-12 md:col-span-4 aspect-[4/3] md:aspect-[4/3] md:mt-24',
    'col-span-12 md:col-span-4 aspect-[4/3] md:aspect-[3/4]',
    'col-span-12 md:col-span-7 md:col-start-6 aspect-[4/3] md:aspect-[16/10]',
    'col-span-12 md:col-span-5 md:col-start-1 md:-mt-24 aspect-[4/5] md:aspect-[4/5]',
    'col-span-12 md:col-span-7 md:col-start-6 aspect-[4/3] md:aspect-[16/10]',
  ]
  return patterns[i % patterns.length]
}

export default function Work() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase
      .from('gallery')
      .select('*')
      .eq('client_id', process.env.NEXT_PUBLIC_CLIENT_ID!)
      .eq('visible', true)
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        setProjects(data || [])
        setLoading(false)
      })
  }, [])

  if (loading) return (
    <section id="work" className="py-24 bg-[#F8F7F3]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <span className="font-mono-label text-[#5C5A55]">Cargando…</span>
      </div>
    </section>
  )

  if (projects.length === 0) return null

  return (
    <section id="work" className="relative bg-[#F8F7F3] pt-12 md:pt-24 pb-24 md:pb-40">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">

        <div className="grid grid-cols-12 gap-y-10 mb-16 md:mb-24">
          <div className="col-span-12 lg:col-span-3">
            <span className="font-mono-label text-[#5C5A55]">— Obra seleccionada</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="font-display text-[#1A1A18] text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight max-w-4xl text-balance">
              Una colección de residencias bespoke en España.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 md:gap-10">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`hover-zoom relative overflow-hidden ${layoutClass(i)} group`}
              style={{ transitionDelay: `${0.05 * (i % 6)}s` }}
            >
              {project.image_url ? (
                <Image
                  src={project.image_url}
                  alt={`${project.caption} — Nio Arquitectura`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
              ) : (
                <div className="absolute inset-0 bg-[#EAE8E3]" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-[#F8F7F3]">
                <div className="flex items-start justify-between">
                  <span className="font-mono-label">
                    {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <ArrowUpRight size={18} strokeWidth={1.2} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  {project.category && (
                    <div className="font-mono-label text-[#F8F7F3]/85 mb-3">{project.category}</div>
                  )}
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1] tracking-tight">
                    {project.caption}
                  </h3>
                  {project.description && (
                    <p className="mt-3 text-sm md:text-base text-[#F8F7F3]/85 max-w-md font-light leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
