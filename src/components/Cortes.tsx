import { motion } from 'motion/react'
import { cortes, negocio } from '../config'
import { Titulo } from './Titulo'

// Alturas alternadas para que la grilla respire y no parezcan tarjetas iguales
const alto = ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]']

export function Cortes() {
  return (
    <section id="cortes" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Titulo eyebrow="Hechos acá, esta semana" bajada="Clientes reales, sin filtros. Si te gusta uno, mostrale la foto a tu barbero y sale igual.">
            Elegí el corte, <span className="text-brass">nosotros lo clavamos</span>
          </Titulo>
          <a
            href={`https://instagram.com/${negocio.instagram}`}
            target="_blank"
            rel="noreferrer"
            className="mb-12 text-sm text-muted underline decoration-line underline-offset-8 transition-colors hover:text-brass md:mb-16"
          >
            Más en Instagram @{negocio.instagram}
          </a>
        </div>

        <div className="columns-2 gap-3 md:columns-3 md:gap-5">
          {cortes.map((c, i) => (
            <motion.figure
              key={c.nombre}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              className={`group relative mb-3 overflow-hidden rounded-lg md:mb-5 ${alto[i % alto.length]}`}
            >
              <img
                src={c.img}
                alt={c.nombre}
                loading="lazy"
                className="size-full object-cover grayscale-[35%] transition-all duration-700 ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 font-display text-xl md:text-2xl">
                {c.nombre}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
