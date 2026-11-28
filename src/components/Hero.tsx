import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { ArrowIcon, Sprig } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Portada: el video se ve limpio, sin textos, velos ni botones encima. El título y los botones van
 * en la franja de debajo. El encabezado queda sólido sobre la portada (ver Header), así no tapa el video.
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])

  // Se reproduce solo mientras está a la vista (así nunca suenan ni corren dos videos a la vez).
  // Con «reducir movimiento» queda en pausa en su primer cuadro.
  useEffect(() => {
    const v = video.current
    const box = ref.current
    if (!v || !box) return
    if (reduce) {
      v.pause()
      return
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.15 })
    io.observe(box)
    return () => io.disconnect()
  }, [reduce])

  return (
    <section id="inicio" aria-label="Portada">
      <div ref={ref} data-hero-video className="relative mt-[4.25rem] aspect-video w-full overflow-hidden bg-bosque lg:aspect-auto lg:h-[calc(100svh-4.25rem)] lg:min-h-[520px]">
        <motion.video
          ref={video}
          style={{ scale }}
          className="size-full object-cover"
          src="media/portada.mp4"
          poster="fotos/portada-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Video de la finca: vista aérea de la casa, los jardines y la piscina"
        />
      </div>

      <div className="bg-bosque">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div>
            <motion.p className="eyebrow !text-salvia" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}>
              Finca · La Vida Que Me Merezco
            </motion.p>
            <Sprig className="mt-5 h-5 w-24 text-champan" />
            <motion.h1
              className="mt-6 text-[clamp(2.7rem,7vw,5.8rem)] !leading-[0.98] !text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, delay: 0.1, ease }}
            >
              El lugar donde la vida se siente <em className="text-champan">como la mereces.</em>
            </motion.h1>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3, ease }}>
            <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-white/80 sm:text-[1.15rem] lg:mt-0">
              Descubre un refugio de tranquilidad, naturaleza y momentos inolvidables.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#reservas" className="btn btn-oro">Reservar mi experiencia <ArrowIcon className="size-4" /></a>
              <a href="#la-finca" className="btn btn-claro">Descubrir la finca</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
