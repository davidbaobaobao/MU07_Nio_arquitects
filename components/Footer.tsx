import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A18] text-[#F8F7F3] pt-20 pb-10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">

        <div className="grid grid-cols-12 gap-10 mb-20">
          <div className="col-span-12 lg:col-span-6">
            <div className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none text-[#F8F7F3]">
              Nio<span className="text-[#8C7A6B]">.</span>
            </div>
            <p className="mt-6 font-mono-label text-[#F8F7F3]/55">
              Estudio de arquitectura residencial de alta gama.
            </p>
          </div>

          <div className="col-span-6 lg:col-span-2">
            <div className="font-mono-label text-[#F8F7F3]/40 mb-4">Contacto</div>
            <p className="text-[#F8F7F3]/75 font-light text-sm">Madrid, España</p>
          </div>

          <div className="col-span-6 lg:col-span-2">
            <div className="font-mono-label text-[#F8F7F3]/40 mb-4">Email</div>
            <a
              href="mailto:davidbaobaobao@gmail.com"
              className="text-[#F8F7F3]/75 font-light text-sm underline-grow hover:text-[#F8F7F3] transition-colors"
            >
              davidbaobaobao@gmail.com
            </a>
          </div>

          <div className="col-span-12 lg:col-span-2">
            <div className="font-mono-label text-[#F8F7F3]/40 mb-4">Horario</div>
            <p className="text-[#F8F7F3]/75 font-light text-sm">L–V · 9:00–17:00</p>
          </div>
        </div>

        <div className="border-t border-[#F8F7F3]/15 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-mono-label text-[#F8F7F3]/40 text-[0.65rem]">
            © 2025 Nio Arquitectura. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link
              href="/aviso-legal"
              className="font-mono-label text-[#F8F7F3]/40 hover:text-[#F8F7F3] transition-colors text-[0.65rem]"
            >
              Aviso legal
            </Link>
            <Link
              href="/privacidad"
              className="font-mono-label text-[#F8F7F3]/40 hover:text-[#F8F7F3] transition-colors text-[0.65rem]"
            >
              Privacidad
            </Link>
            <Link
              href="/cookies"
              className="font-mono-label text-[#F8F7F3]/40 hover:text-[#F8F7F3] transition-colors text-[0.65rem]"
            >
              Cookies
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
