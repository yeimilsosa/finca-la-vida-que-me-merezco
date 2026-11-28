import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { CloseIcon, WhatsAppIcon } from './Icons'
import { waLink, ext } from '../lib/whatsapp'

export const NAV = [
  { id: 'la-finca', label: 'La finca' },
  { id: 'experiencias', label: 'Experiencias' },
  { id: 'galeria', label: 'Galería' },
  { id: 'video', label: 'Video' },
  { id: 'ubicacion', label: 'Ubicación' },
  { id: 'contacto', label: 'Contacto' },
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className="group flex flex-col leading-none" aria-label={`Finca ${site.name}, ir al inicio`}>
      <span className={`text-[0.62rem] font-semibold uppercase tracking-[0.42em] ${light ? 'text-champan' : 'text-champan-hondo'}`}>{site.kicker}</span>
      <span className={`mt-1 font-serif text-[1.35rem] italic sm:text-[1.5rem] ${light ? 'text-white' : 'text-bosque'}`}>{site.name}</span>
    </a>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Siempre sólido: la portada tiene el video debajo del encabezado, sin nada encima.
  const solid = !open
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-(--ease-suave) ${
        solid ? `bg-crema/95 py-3 backdrop-blur-md ${scrolled ? 'shadow-[0_1px_0_rgb(85_83_79/0.08)]' : ''}` : 'bg-transparent py-3'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo light={!solid} />
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`relative text-[0.78rem] font-medium uppercase tracking-[0.18em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-champan after:transition-transform after:duration-500 hover:after:scale-x-100 ${
                    solid ? 'text-tinta hover:text-bosque' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#reservas" className="btn btn-oro hidden !min-h-11 !px-5 sm:inline-flex">Reservar</a>
          {/* WhatsApp siempre visible en la barra en pantallas menores de 1440 px (ahí no flota sobre el contenido). */}
          <a
            href={waLink()}
            {...ext}
            aria-label={`Escribir por WhatsApp al ${site.whatsappDisplay}`}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_6px_16px_-6px_rgb(37_211_102/0.8)] transition-transform hover:scale-105 active:scale-95 min-[1440px]:hidden"
          >
            <WhatsAppIcon className="size-6" />
          </a>
          <button
            type="button"
            className={`relative grid size-11 place-items-center rounded-full lg:hidden ${solid ? 'text-bosque' : 'text-white'}`}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute h-px w-6 bg-current transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            className="fixed inset-0 -z-10 flex flex-col bg-bosque px-6 pb-10 pt-28 text-crema lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2.5 font-serif text-[2.1rem] italic text-crema">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#reservas"
              onClick={() => setOpen(false)}
              className="btn btn-oro mt-auto w-full"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              Reservar mi experiencia
            </motion.a>
            <button type="button" className="sr-only" onClick={() => setOpen(false)}>
              <CloseIcon /> Cerrar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
