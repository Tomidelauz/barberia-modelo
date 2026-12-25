import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { negocio } from '../config'
import { useEstado } from '../estado'
import { irA, paginasDe, type PaginaId } from '../paginas'

export function Nav({ actual }: { actual: PaginaId }) {
  const { modo, unidades, setCarritoAbierto } = useEstado()
  const paginas = paginasDe(modo)
  const tiraMovil = useRef<HTMLUListElement>(null)

  // En móvil, centrar la pestaña activa dentro de la tira
  useEffect(() => {
    const tira = tiraMovil.current
    const activa = tira?.querySelector<HTMLElement>('[aria-current=page]')
    if (tira && activa) tira.scrollTo({ left: activa.offsetLeft - (tira.clientWidth - activa.offsetWidth) / 2, behavior: 'smooth' })
  }, [actual])

  const tabs = (id: string) =>
    paginas.map((p) => (
      <li key={p.id} className="shrink-0">
        <a
          href={p.id === 'inicio' ? '#' : `#${p.id}`}
          onClick={(e) => {
            e.preventDefault()
            irA(p.id)
          }}
          aria-current={actual === p.id ? 'page' : undefined}
          className={`relative block px-3 py-2.5 text-[15px] font-medium transition-colors ${
            actual === p.id ? 'text-fg' : 'text-muted hover:text-fg'
          }`}
        >
          {p.titulo}
          {actual === p.id && (
            <motion.span
              layoutId={`tab-${id}`}
              className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-brass"
              transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            />
          )}
        </a>
      </li>
    ))

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            irA('inicio')
          }}
          className="flex items-center gap-3"
          aria-label={`${negocio.nombre}, inicio`}
        >
          <span className="grid size-9 place-items-center rounded-full border border-brass/60 font-display text-xl text-brass">
            {negocio.nombre.split(' ').pop()?.[0]}
          </span>
          <span className="whitespace-nowrap font-display text-xl leading-none sm:text-2xl">{negocio.nombre}</span>
        </a>

        <ul className="hidden items-center lg:flex">{tabs('desk')}</ul>

        <div className="flex items-center gap-2">
          {modo === 'tienda' && (
            <button
              onClick={() => setCarritoAbierto(true)}
              className="relative grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-brass"
              aria-label={`Abrir carrito, ${unidades} productos`}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
                <path d="M5 7h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 7Z" />
                <path d="M9 7V6a3 3 0 0 1 6 0v1" />
              </svg>
              {unidades > 0 && (
                <span
                  key={unidades}
                  className="absolute -right-1 -top-1 grid size-5 animate-[pop_.4s_cubic-bezier(.34,1.56,.64,1)] place-items-center rounded-full bg-brass text-[11px] font-semibold text-bg"
                >
                  {unidades}
                </span>
              )}
            </button>
          )}
          <button onClick={() => irA('reservar')} className="btn btn-brass !min-h-11 !px-5 text-sm">
            Reservar
          </button>
        </div>
      </nav>

      {/* Móvil y tablet: pestañas deslizables bajo el logo */}
      <ul ref={tiraMovil} className="flex overflow-x-auto px-2 [scrollbar-width:none] lg:hidden">{tabs('mob')}</ul>
    </header>
  )
}
