import { experiences } from '../config/site'
import { Reveal, SectionHeading } from './Reveal'
import { ArrowIcon } from './Icons'

export function Experiences() {
  return (
    <section id="experiencias" className="bg-arena/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="La experiencia" title={<>Cada visita, <em className="text-oliva-hondo">a tu medida</em></>} text="Elige cómo quieres vivir la finca. Cuéntanos tu plan y te ayudamos a prepararlo." />
          <Reveal>
            <a href="#reservas" className="btn btn-linea shrink-0">Consultar disponibilidad</a>
          </Reveal>
        </div>

        <div role="list" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((x, i) => (
            <Reveal key={x.title} delay={(i % 3) * 0.12} className="h-full">
              <div role="listitem" className="group relative h-[26rem] overflow-hidden rounded-[1.75rem] bg-bosque sm:h-[30rem]">
                <img
                  src={x.image}
                  alt={x.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-(--ease-suave) group-hover:scale-[1.07] motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(30_34_26/0.85))] transition-opacity duration-700 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="font-serif text-[1rem] italic text-champan">0{i + 1}</span>
                  <h3 className="mt-1 text-[1.9rem] !text-white">{x.title}</h3>
                  <p className="mt-2 max-w-xs text-[0.98rem] text-white/80 transition-all duration-700 ease-(--ease-suave) can-hover:max-h-0 can-hover:translate-y-3 can-hover:opacity-0 can-hover:group-hover:max-h-40 can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-100 can-hover:group-focus-within:max-h-40 can-hover:group-focus-within:opacity-100">
                    {x.text}
                  </p>
                  <a
                    href="#reservas"
                    data-experiencia={x.title}
                    className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white after:absolute after:inset-0"
                    aria-label={`Consultar por ${x.title}`}
                  >
                    Consultar <ArrowIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
