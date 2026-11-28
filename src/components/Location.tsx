import { site } from '../config/site'
import { waLink, ext } from '../lib/whatsapp'
import { Reveal, SectionHeading } from './Reveal'
import { PinIcon, WhatsAppIcon } from './Icons'

export function Location() {
  const { address, mapsQuery, mapsEmbedUrl, directions } = site.location
  const mapsLink = mapsQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}` : ''
  return (
    <section id="ubicacion" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Ubicación" title={<>Cómo <em className="text-oliva-hondo">llegar</em></>} />
          <Reveal delay={0.1} className="mt-8 space-y-6">
            <p className="flex gap-3 text-[1.05rem]">
              <PinIcon className="mt-1 size-5 shrink-0 text-champan-hondo" />
              <span>{address || 'Te enviamos la ubicación exacta por WhatsApp al confirmar tu visita.'}</span>
            </p>
            {directions.length > 0 ? (
              <ol className="space-y-3 border-l border-champan/50 pl-6">
                {directions.map((d, i) => (
                  <li key={i} className="relative text-[1rem] before:absolute before:-left-[1.95rem] before:top-2 before:size-2.5 before:rounded-full before:bg-champan">{d}</li>
                ))}
              </ol>
            ) : (
              <p className="text-[1rem] text-tinta/80">¿Necesitas indicaciones para llegar? Escríbenos y te guiamos paso a paso desde donde estés.</p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              {mapsLink && (
                <a href={mapsLink} {...ext} className="btn btn-oliva">Abrir en Google Maps</a>
              )}
              <a href={waLink('Hola, ¿me pueden enviar la ubicación de la finca y las indicaciones para llegar?')} {...ext} className="btn btn-linea">
                <WhatsAppIcon className="size-5" /> Pedir ubicación
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative overflow-hidden rounded-[2rem] bg-arena">
          {mapsEmbedUrl ? (
            <iframe
              title="Mapa de la ubicación de la finca"
              src={mapsEmbedUrl}
              className="block aspect-[4/3] w-full border-0 lg:aspect-[16/11]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="relative aspect-[4/3] lg:aspect-[16/11]">
              <img src="fotos/panorama.webp" alt="Vista panorámica de la finca y la montaña" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_38%]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(30_34_26/0.75))]" />
              <p className="absolute bottom-6 left-6 right-6 font-serif text-[1.6rem] italic leading-tight text-white">Un refugio entre montañas, a un mensaje de distancia.</p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
