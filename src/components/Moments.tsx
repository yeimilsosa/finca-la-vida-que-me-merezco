import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from './Reveal'

const MOMENTS = [
  { quote: 'Despierta rodeado de naturaleza.', img: 'fotos/montanas-guayacan.webp', alt: 'Amanecer nublado sobre las montañas y un guayacán en flor', focus: '50% 30%' },
  { quote: 'Regálate el descanso que mereces.', img: 'fotos/piscina-kiosko.webp', alt: 'Piscina y kiosco de la finca entre árboles', focus: '50% 55%' },
  { quote: 'Cada rincón invita a vivir algo especial.', img: 'fotos/guayacan-2.webp', alt: 'Guayacán rosado con pétalos caídos sobre el prado', focus: '50% 45%' },
]

function Moment({ m, i }: { m: (typeof MOMENTS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])
  const flip = i % 2 === 1
  return (
    <div ref={ref} className={`grid items-center gap-10 md:grid-cols-12 md:gap-6 ${i ? 'mt-20 md:mt-28' : ''}`}>
      <div className={`relative overflow-hidden rounded-[2rem] md:col-span-7 ${flip ? 'md:order-2 md:col-start-6' : ''} aspect-[4/5] sm:aspect-[5/4] md:aspect-[16/11]`}>
        <motion.img
          src={m.img}
          alt={m.alt}
          loading="lazy"
          style={{ y, objectPosition: m.focus }}
          className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover"
        />
      </div>
      <Reveal className={`md:col-span-5 ${flip ? 'md:order-1 md:pr-10' : 'md:pl-14'}`}>
        <span className="font-serif text-[4.5rem] leading-none text-champan/60" aria-hidden="true">“</span>
        <p className="-mt-6 font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] italic leading-[1.1] text-bosque">{m.quote}</p>
        <span className="mt-8 block h-px w-16 bg-champan" />
      </Reveal>
    </div>
  )
}

export function Moments() {
  return (
    <section className="py-24 sm:py-36" aria-labelledby="momentos-titulo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
          <p className="eyebrow">Momentos</p>
          <h2 id="momentos-titulo" className="mt-4 text-[clamp(2.4rem,5vw,4rem)]">Un lugar para vivir <em className="text-oliva-hondo">momentos únicos</em></h2>
        </Reveal>
        {MOMENTS.map((m, i) => (
          <Moment key={m.quote} m={m} i={i} />
        ))}
      </div>
    </section>
  )
}
