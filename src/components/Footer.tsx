import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { waLink, ext } from '../lib/whatsapp'
import { NAV } from './Header'
import { socialLinks } from './Contact'
import { Sprig, WhatsAppIcon } from './Icons'

export function Footer() {
  return (
    <footer className="bg-bosque pb-28 pt-20 text-crema/80 sm:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Sprig className="h-6 w-28 text-champan" />
          <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.42em] text-champan">Finca</p>
          <p className="mt-2 font-serif text-[clamp(2.2rem,5vw,3.6rem)] uppercase leading-none tracking-[0.06em] text-crema">{site.name}</p>
          <p className="mt-6 max-w-md font-serif text-[1.3rem] italic text-crema/80">“{site.tagline}”</p>
        </div>
        <nav aria-label="Pie de página" className="mt-12 border-y border-crema/15 py-6">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[...NAV, { id: 'reservas', label: 'Reservas' }].map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-[0.75rem] uppercase tracking-[0.2em] hover:text-champan">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col items-center justify-between gap-5 text-sm sm:flex-row">
          <ul className="flex gap-3">
            {socialLinks().map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} {...ext} aria-label={label} className="grid size-11 place-items-center rounded-full border border-crema/20 transition-colors hover:border-champan hover:text-champan">
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} Finca {site.name}</p>
        </div>
      </div>
    </footer>
  )
}

/** Botón flotante de WhatsApp. */
export function WhatsAppFloat() {
  // Solo en pantallas de 1440 px o más, donde queda en el margen libre sin tapar contenido (en las
  // menores el botón va en la barra superior, ver Header). Aparece al pasar el video de la portada.
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = document.querySelector('[data-hero-video]')
    if (!el) return setShow(true)
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <AnimatePresence>
    {show && <motion.a
      href={waLink()}
      {...ext}
      aria-label={`Escríbenos por WhatsApp al ${site.whatsappDisplay}`}
      className="fixed bottom-6 right-6 z-30 hidden size-14 min-[1440px]:grid place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)]"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <WhatsAppIcon className="size-7" />
    </motion.a>}
    </AnimatePresence>
  )
}
