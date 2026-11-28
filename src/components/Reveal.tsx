import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type Props = HTMLMotionProps<'div'> & { children: ReactNode; delay?: number; y?: number }

/** Aparición suave al entrar en pantalla (se desactiva sola con «reducir movimiento»). */
export function Reveal({ children, delay = 0, y = 28, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, text, light = false, center = false }: { eyebrow: string; title: ReactNode; text?: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${light ? '!text-salvia' : ''}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-[clamp(2.4rem,5vw,4rem)] ${light ? '!text-crema' : ''}`}>{title}</h2>
      {text && <p className={`mt-5 text-[1.05rem] ${light ? 'text-crema/80' : ''}`}>{text}</p>}
    </Reveal>
  )
}
