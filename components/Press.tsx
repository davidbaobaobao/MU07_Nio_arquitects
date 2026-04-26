const publications = [
  'Architectural Digest',
  'AD España',
  'Wallpaper*',
  'El Croquis',
  'Dezeen',
  'ArchDaily',
  'Domus',
  'Casabella',
  'Dwell',
  'World Architecture Festival',
]

export default function Press() {
  const items = [...publications, ...publications]

  return (
    <div className="bg-[#F8F7F3] py-20 md:py-28 border-y border-[#D5D2C9]/70 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16 mb-12">
        <div className="flex items-baseline justify-between">
          <span className="font-mono-label text-[#5C5A55]">— Reconocimiento</span>
          <span className="font-display text-2xl md:text-4xl text-[#1A1A18]">Publicado y premiado en</span>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="marquee">
          {items.map((pub, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="font-display text-3xl md:text-5xl text-[#1A1A18]/70 italic font-light">
                {pub}
              </span>
              <span className="text-[#8C7A6B] not-italic mx-4 font-display text-3xl md:text-5xl">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
