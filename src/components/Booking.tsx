import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { experiences } from '../config/site'
import { formatDate, openWhatsApp, waLink, ext } from '../lib/whatsapp'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './Icons'

type Data = { nombre: string; whatsapp: string; llegada: string; salida: string; huespedes: string; tipo: string; mensaje: string }
type Errors = Partial<Record<keyof Data, string>>
const EMPTY: Data = { nombre: '', whatsapp: '', llegada: '', salida: '', huespedes: '2', tipo: '', mensaje: '' }
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

function validate(d: Data): Errors {
  const e: Errors = {}
  if (d.nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo.'
  const digits = d.whatsapp.replace(/\D/g, '')
  if (digits.length < 7 || digits.length > 15) e.whatsapp = 'Escribe un número de WhatsApp válido (solo números, con indicativo si es de otro país).'
  if (!d.llegada) e.llegada = 'Elige la fecha de llegada.'
  else if (d.llegada < today()) e.llegada = 'La llegada no puede ser una fecha pasada.'
  if (!d.salida) e.salida = 'Elige la fecha de salida.'
  else if (d.llegada && d.salida <= d.llegada) e.salida = 'La salida debe ser después de la llegada.'
  const n = Number(d.huespedes)
  if (!Number.isInteger(n) || n < 1 || n > 200) e.huespedes = 'Indica cuántas personas vienen.'
  if (!d.tipo) e.tipo = 'Elige el tipo de experiencia.'
  return e
}

function message(d: Data) {
  const lines = [
    'Hola, quiero consultar disponibilidad en la finca La Vida Que Me Merezco.',
    '',
    `• Nombre: ${d.nombre.trim()}`,
    `• WhatsApp: ${d.whatsapp.trim()}`,
    `• Llegada: ${formatDate(d.llegada)}`,
    `• Salida: ${formatDate(d.salida)}`,
    `• Huéspedes: ${d.huespedes}`,
    `• Experiencia: ${d.tipo}`,
  ]
  if (d.mensaje.trim()) lines.push(`• Mensaje: ${d.mensaje.trim()}`)
  return lines.join('\n')
}

export function Booking() {
  const id = useId()
  const [d, setD] = useState<Data>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<{ text: string; blocked: boolean } | null>(null)

  // Las tarjetas de experiencias («Consultar») preseleccionan el tipo.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-experiencia]')
      if (a?.dataset.experiencia) setD((x) => ({ ...x, tipo: a.dataset.experiencia! }))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const set = (k: keyof Data) => (e: { target: { value: string } }) => {
    setD((x) => ({ ...x, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(d)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    const text = message(d)
    const ok = openWhatsApp(text)
    setSent({ text, blocked: !ok })
  }

  const field = (k: keyof Data) => ({
    id: `${id}-${k}`,
    name: k,
    value: d[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined,
  })
  const Err = ({ k }: { k: keyof Data }) => (errors[k] ? <p id={`${id}-${k}-err`} className="error">{errors[k]}</p> : null)

  return (
    <section id="reservas" className="relative overflow-hidden bg-arena/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 [&>*]:min-w-0">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">Reservas</p>
            <h2 className="mt-4 text-[clamp(2.4rem,5vw,4rem)]">Reserva <em className="text-oliva-hondo">tu experiencia</em></h2>
            <p className="mt-6 max-w-md text-[1.05rem]">
              Cuéntanos tus fechas y tu plan. Tu solicitud llega a nuestro WhatsApp y te respondemos para confirmar disponibilidad y tarifas.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[2rem] lg:block">
            <img src="fotos/piscina-kiosko.webp" alt="Piscina y kiosco de la finca" loading="lazy" className="size-full object-cover object-[50%_55%]" />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form noValidate onSubmit={submit} className="rounded-[2rem] bg-crema p-6 shadow-[0_30px_70px_-40px_rgb(47_53_41/0.45)] sm:p-10" aria-label="Formulario de reservas">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 [&>*]:min-w-0">
              <div className="sm:col-span-2">
                <label className="etiqueta" htmlFor={`${id}-nombre`}>Nombre completo</label>
                <input className="campo" autoComplete="name" placeholder="Tu nombre y apellido" {...field('nombre')} />
                <Err k="nombre" />
              </div>
              <div className="sm:col-span-2">
                <label className="etiqueta" htmlFor={`${id}-whatsapp`}>Número de WhatsApp</label>
                <input className="campo" type="tel" inputMode="tel" autoComplete="tel" placeholder="300 123 4567" {...field('whatsapp')} />
                <Err k="whatsapp" />
              </div>
              <div>
                <label className="etiqueta" htmlFor={`${id}-llegada`}>Fecha de llegada</label>
                <input className="campo" type="date" min={today()} {...field('llegada')} />
                <Err k="llegada" />
              </div>
              <div>
                <label className="etiqueta" htmlFor={`${id}-salida`}>Fecha de salida</label>
                <input className="campo" type="date" min={d.llegada || today()} {...field('salida')} />
                <Err k="salida" />
              </div>
              <div>
                <label className="etiqueta" htmlFor={`${id}-huespedes`}>Número de huéspedes</label>
                <input className="campo" type="number" inputMode="numeric" min={1} max={200} {...field('huespedes')} />
                <Err k="huespedes" />
              </div>
              <div>
                <label className="etiqueta" htmlFor={`${id}-tipo`}>Tipo de experiencia</label>
                <select className="campo appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235f6a55%22 stroke-width=%221.8%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10" {...field('tipo')}>
                  <option value="">Elige una opción</option>
                  {experiences.map((x) => (
                    <option key={x.title} value={x.title}>{x.title}</option>
                  ))}
                  <option value="Otro plan">Otro plan</option>
                </select>
                <Err k="tipo" />
              </div>
              <div className="sm:col-span-2">
                <label className="etiqueta" htmlFor={`${id}-mensaje`}>Mensaje adicional <span className="font-normal normal-case tracking-normal text-tinta/60">(opcional)</span></label>
                <textarea className="campo min-h-28 resize-y" rows={4} placeholder="Cuéntanos qué celebras o qué necesitas" {...field('mensaje')} />
              </div>
            </div>
            <button type="submit" className="btn btn-oro mt-8 w-full !min-h-14">
              <WhatsAppIcon className="size-5" /> Consultar disponibilidad
            </button>
            <p className="mt-4 text-center text-sm text-tinta/70">Enviar la solicitud no confirma la reserva: te respondemos por WhatsApp.</p>

            <AnimatePresence>
              {sent && (
                <motion.div
                  role="status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 rounded-2xl border border-salvia bg-salvia/25 p-5 text-[0.98rem] text-bosque"
                >
                  <p className="font-semibold">{sent.blocked ? 'Tu solicitud está lista.' : 'Abrimos WhatsApp con tu solicitud.'}</p>
                  <p className="mt-1">
                    {sent.blocked ? 'Toca el botón para enviarla por WhatsApp.' : 'Si no se abrió, usa este botón.'}
                  </p>
                  <a href={waLink(sent.text)} {...ext} className="btn btn-oliva mt-4 !min-h-11">
                    <WhatsAppIcon className="size-5" /> Abrir WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
