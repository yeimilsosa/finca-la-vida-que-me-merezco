import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from './Reveal'
import { Sprig } from './Icons'

export function Welcome() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yBack = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['10%', '-10%'])
  const yFront = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['22%', '-18%'])

  return (
    <section ref={ref} id="la-finca" className="relative overflow-hidden py-24 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div>
          <Reveal>
            <p className="eyebrow">Bienvenido</p>
            <Sprig className="mt-5 h-5 w-24 text-champan" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 text-[clamp(2.3rem,4.6vw,3.9rem)]">
              Hay lugares que no solo se visitan, <em className="text-oliva-hondo">se viven.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-lg text-[1.1rem]">
              Bienvenido a un espacio creado para desconectar del mundo y reconectar contigo. Guayacanes en flor, jardines abiertos,
              una piscina entre los árboles y la montaña siempre de fondo.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <a href="#experiencias" className="btn btn-oliva">Ver experiencias</a>
            <a href="#galeria" className="btn btn-linea">Ver galería</a>
          </Reveal>
        </div>

        <div className="relative mx-auto h-[min(118vw,640px)] w-full max-w-[560px]">
          <motion.figure style={{ y: yBack }} className="absolute right-0 top-0 h-[82%] w-[66%] overflow-hidden rounded-t-full rounded-b-[2rem] shadow-[0_30px_60px_-30px_rgb(47_53_41/0.5)]">
            <img src="fotos/montanas-guayacan.webp" alt="Guayacán rosado en flor frente al prado y las montañas" className="size-full object-cover" loading="lazy" />
          </motion.figure>
          <motion.figure style={{ y: yFront }} className="absolute bottom-0 left-0 h-[58%] w-[50%] overflow-hidden rounded-[2rem] border-[6px] border-crema shadow-[0_30px_60px_-25px_rgb(47_53_41/0.55)]">
            <img src="fotos/casa.webp" alt="Casa principal de la finca vista desde el aire" className="size-full object-cover object-[50%_38%]" loading="lazy" />
          </motion.figure>
          <div className="absolute -left-4 top-10 hidden size-28 place-items-center rounded-full bg-arena text-center sm:grid">
            <span className="font-serif text-[1.05rem] italic leading-tight text-oliva-hondo">Naturaleza<br />y descanso</span>
          </div>
        </div>
      </div>
    </section>
  )
}
