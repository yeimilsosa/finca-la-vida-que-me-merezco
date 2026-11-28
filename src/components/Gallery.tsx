import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery } from '../config/site'
import { Reveal, SectionHeading } from './Reveal'
import { ArrowIcon, CloseIcon, ExpandIcon } from './Icons'

const SHAPE: Record<string, string> = { tall: 'aspect-[9/16]', portrait: 'aspect-[4/5]', square: 'aspect-square', wide: 'aspect-[4/3]' }

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const last = useRef<HTMLButtonElement | null>(null)
  const n = gallery.length
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n])
  const close = useCallback(() => {
    setOpen(null)
    last.current?.focus()
  }, [])

  useEffect(() => {
    if (open === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, go, close])

  // Deslizar con el dedo en el visor.
  const touch = useRef(0)
  return (
    <section id="galeria" className="bg-crema py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading center eyebrow="Galería" title={<>La finca, <em className="text-oliva-hondo">desde el aire</em></>} text="Toca cualquier imagen para verla en grande." />
        <div className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {gallery.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.08} className="mb-3 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={(e) => {
                  last.current = e.currentTarget
                  setOpen(i)
                }}
                className={`group relative block w-full overflow-hidden rounded-2xl bg-arena ${SHAPE[p.shape]}`}
                aria-label={`Ampliar: ${p.alt}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  style={{ objectPosition: p.focus }}
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-(--ease-suave) group-hover:scale-[1.06] motion-reduce:transition-none"
                />
                <span className="absolute inset-0 bg-bosque/0 transition-colors duration-500 group-hover:bg-bosque/20" />
                <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/85 text-bosque opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ExpandIcon className="size-4" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Visor de fotos"
            className="fixed inset-0 z-50 flex items-center justify-center bg-bosque/95 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={open}
                src={gallery[open].src}
                alt={gallery[open].alt}
                className="max-h-[86svh] max-w-full rounded-xl object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tracking-[0.2em] text-white/70">{open + 1} / {n}</p>
            <button type="button" autoFocus onClick={close} className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Cerrar visor">
              <CloseIcon />
            </button>
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(d)
                }}
                className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 ${d < 0 ? 'left-3 sm:left-6' : 'right-3 sm:right-6'}`}
                aria-label={d < 0 ? 'Foto anterior' : 'Foto siguiente'}
              >
                <ArrowIcon dir={d < 0 ? 'left' : 'right'} />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
