import { useId, useState, type FormEvent } from 'react'
import { site } from '../config/site'
import { openWhatsApp, waLink, ext } from '../lib/whatsapp'
import { Reveal, SectionHeading } from './Reveal'
import { FacebookIcon, InstagramIcon, MailIcon, WhatsAppIcon } from './Icons'

export function socialLinks() {
  return [
    { href: waLink(), label: site.whatsappDisplay || 'WhatsApp', Icon: WhatsAppIcon, show: true },
    { href: site.instagram, label: 'Instagram', Icon: InstagramIcon, show: !!site.instagram },
    { href: site.facebook, label: 'Facebook', Icon: FacebookIcon, show: !!site.facebook },
    { href: site.email ? `mailto:${site.email}` : '', label: site.email || 'Correo', Icon: MailIcon, show: !!site.email },
  ].filter((s) => s.show)
}

export function Contact() {
  const id = useId()
  const [d, setD] = useState({ nombre: '', mensaje: '' })
  const [err, setErr] = useState<{ nombre?: string; mensaje?: string }>({})
  const [ready, setReady] = useState<{ text: string; opened: boolean } | null>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const x: typeof err = {}
    if (d.nombre.trim().length < 2) x.nombre = 'Escribe tu nombre.'
    if (d.mensaje.trim().length < 5) x.mensaje = 'Escribe tu mensaje.'
    setErr(x)
    if (Object.keys(x).length) return
    const text = `Hola, soy ${d.nombre.trim()}.\n${d.mensaje.trim()}`
    setReady({ text, opened: openWhatsApp(text) })
  }

  return (
    <section id="contacto" className="bg-salvia/35 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 [&>*]:min-w-0">
        <div>
          <SectionHeading eyebrow="Contacto" title={<>Hablemos de <em className="text-oliva-hondo">tu próxima visita</em></>} text="Escríbenos con tus preguntas: fechas, planes, celebraciones o lo que necesites saber." />
          <Reveal delay={0.12} className="mt-10 flex flex-wrap gap-3">
            {socialLinks().map(({ href, label, Icon }) => (
              <a key={label} href={href} {...ext} className="btn btn-linea !normal-case !tracking-normal">
                <Icon className="size-5" /> {label}
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form noValidate onSubmit={submit} className="rounded-[2rem] bg-crema p-6 sm:p-10" aria-label="Formulario de contacto">
            <label className="etiqueta" htmlFor={`${id}-n`}>Nombre</label>
            <input id={`${id}-n`} className="campo" autoComplete="name" value={d.nombre} aria-invalid={err.nombre ? true : undefined} onChange={(e) => setD({ ...d, nombre: e.target.value })} />
            {err.nombre && <p className="error">{err.nombre}</p>}
            <label className="etiqueta mt-5" htmlFor={`${id}-m`}>Mensaje</label>
            <textarea id={`${id}-m`} className="campo min-h-32" rows={5} value={d.mensaje} aria-invalid={err.mensaje ? true : undefined} onChange={(e) => setD({ ...d, mensaje: e.target.value })} />
            {err.mensaje && <p className="error">{err.mensaje}</p>}
            <button type="submit" className="btn btn-oliva mt-7 w-full">
              <WhatsAppIcon className="size-5" /> Enviar por WhatsApp
            </button>
            {ready && (
              <p role="status" className="mt-4 text-center text-sm">
                {ready.opened ? 'Si WhatsApp no se abrió, ' : 'Tu mensaje está listo: '}
                <a className="font-semibold text-oliva-hondo underline" href={waLink(ready.text)} {...ext}>toca aquí para enviarlo</a>.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
