import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Reveal } from './Reveal'
import { SoundIcon, Sprig } from './Icons'

/**
 * Video completo de la finca (horizontal, 16:9) en un marco amplio. Se carga solo al acercarse y se
 * reproduce solo mientras está a la vista. Ningún texto ni botón de la página va encima del video.
 */
export function Cinema() {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [sound, setSound] = useState(false)
  const reduce = useReducedMotion()

  // Se descarga al acercarse.
  useEffect(() => {
    const el = box.current
    if (!el || near) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '400px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  // Se reproduce solo mientras está a la vista.
  useEffect(() => {
    const el = box.current
    if (!el || !near) return
    const io = new IntersectionObserver(
      ([e]) => {
        const v = video.current
        if (!v) return
        if (e.isIntersecting && !reduce) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce, near])

  const toggleSound = () => {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setSound(!v.muted)
    if (v.paused) v.play().catch(() => {})
  }

  return (
    <section id="video" className="relative overflow-hidden bg-bosque py-24 text-crema sm:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-oliva/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow !text-salvia">Video</p>
              <Sprig className="mt-5 h-5 w-24 text-champan" />
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 font-serif text-[clamp(2.3rem,4.6vw,4rem)] italic leading-[1.05] text-crema">
                Más que un destino, una experiencia que merece ser vivida.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.24}>
            <p className="max-w-md text-[1.05rem] text-crema/75">Recorre la finca: la casa, sus escaleras y salones, los jardines, la piscina y la montaña que la rodea.</p>
            <a href="#reservas" className="btn btn-oro mt-8">Reservar mi experiencia</a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 sm:mt-16">
          <div ref={box} className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] border border-champan/40 bg-black shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:rounded-[2rem]">
            {near ? (
              <video
                ref={video}
                className="size-full object-cover"
                src="media/video.mp4"
                poster="fotos/video-poster.webp"
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Video de la finca: vista aérea, la casa por dentro, la piscina y los jardines"
              />
            ) : (
              <img src="fotos/video-poster.webp" alt="" className="size-full object-cover" />
            )}
          </div>
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-champan/50 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-crema transition-colors hover:bg-crema/10"
              aria-pressed={sound}
            >
              <SoundIcon className="size-4" on={sound} /> {sound ? 'Silenciar' : 'Activar sonido'}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
