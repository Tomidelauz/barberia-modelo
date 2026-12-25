import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { precio, productos } from '../config'
import { useEstado } from '../estado'
import { Titulo } from './Titulo'

const categorias = ['Todo', ...new Set(productos.map((p) => p.categoria))]
const sinAcentos = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

type Orden = 'relevancia' | 'menor' | 'mayor'

export function Tienda() {
  const { agregar, cambiar, carrito, setCarritoAbierto, unidades, total } = useEstado()
  const [cat, setCat] = useState('Todo')
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState<Orden>('relevancia')

  const lista = useMemo(() => {
    const q = sinAcentos(busqueda.trim())
    const filtrada = productos.filter(
      (p) => (cat === 'Todo' || p.categoria === cat) && (!q || sinAcentos(`${p.nombre} ${p.detalle} ${p.categoria}`).includes(q)),
    )
    if (orden === 'menor') return [...filtrada].sort((a, b) => a.precio - b.precio)
    if (orden === 'mayor') return [...filtrada].sort((a, b) => b.precio - a.precio)
    return filtrada
  }, [cat, busqueda, orden])

  const cuenta = (c: string) => (c === 'Todo' ? productos.length : productos.filter((p) => p.categoria === c).length)

  return (
    <section id="tienda" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Titulo eyebrow="Probados en cada corte" bajada="Los mismos productos que usamos en el sillón. Pedilos por WhatsApp y retiralos cuando vengas.">
        Tu barba y tu pelo, <span className="text-brass">igual que al salir</span>
      </Titulo>

      {/* Buscador */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Buscar productos</span>
          <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscá aceite, kit, shampoo…"
            className="h-12 w-full rounded-xl border border-line bg-bg-2 pl-12 pr-4 text-base outline-none transition-colors placeholder:text-muted/70 focus:border-brass"
          />
        </label>
        <label className="flex h-12 items-center gap-2 rounded-xl border border-line bg-bg-2 px-4 text-sm">
          <span className="text-muted">Ordenar:</span>
          <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} className="bg-transparent font-medium outline-none [&>option]:bg-bg-2">
            <option value="relevancia">Más vendidos</option>
            <option value="menor">Menor precio</option>
            <option value="mayor">Mayor precio</option>
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[13rem_1fr]">
        {/* Filtros: columna en escritorio, chips en móvil */}
        <aside>
          <h3 className="mb-3 hidden text-sm font-semibold lg:block">Categorías</h3>
          <ul data-noswipe className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0.5 lg:px-0" role="tablist" aria-label="Categorías">
            {categorias.map((c) => (
              <li key={c} className="shrink-0">
                <button
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-full border px-4 text-sm transition-colors lg:rounded-lg lg:border-transparent lg:px-3 ${
                    cat === c ? 'border-brass bg-brass text-bg lg:bg-brass/15 lg:text-fg' : 'border-line text-muted hover:text-fg lg:hover:bg-fg/5'
                  }`}
                >
                  {c}
                  <span className={`hidden text-xs lg:inline ${cat === c ? 'text-brass' : 'text-muted/70'}`}>{cuenta(c)}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <p className="mb-3 text-sm text-muted" aria-live="polite">
            {lista.length} {lista.length === 1 ? 'resultado' : 'resultados'}
            {busqueda.trim() && <> para “{busqueda.trim()}”</>}
          </p>

          {lista.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
              <p className="font-medium">No encontramos “{busqueda.trim()}”.</p>
              <button onClick={() => { setBusqueda(''); setCat('Todo') }} className="btn btn-ghost mt-5 !min-h-11 text-sm">
                Ver todos los productos
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-bg-2/60">
              <AnimatePresence initial={false} mode="popLayout">
                {lista.map((p) => {
                  const cantidad = carrito.find((i) => i.producto.id === p.id)?.cantidad ?? 0
                  return (
                    <motion.li
                      key={p.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-4 p-3 sm:gap-5 sm:p-4"
                    >
                      <img src={p.img} alt={p.nombre} loading="lazy" className="size-24 shrink-0 rounded-xl bg-bg object-cover sm:size-28" />
                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-center sm:gap-6">
                        <div className="min-w-0">
                          <p className="text-xs text-muted">{p.categoria}</p>
                          <h3 className="mt-0.5 font-medium leading-snug sm:text-lg">{p.nombre}</h3>
                          <p className="text-sm text-muted">{p.detalle}</p>
                          <p className="mt-1 text-xs font-medium text-brass">Retiralo hoy en el local</p>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
                          <span className="font-display text-xl sm:text-2xl">{precio(p.precio)}</span>
                          {cantidad === 0 ? (
                            <button onClick={() => agregar(p)} className="btn btn-brass !min-h-10 !px-4 text-sm">
                              Agregar
                            </button>
                          ) : (
                            <div className="flex items-center rounded-full border border-brass">
                              <button onClick={() => cambiar(p.id, -1)} className="grid size-10 place-items-center text-lg" aria-label={`Quitar uno de ${p.nombre}`}>
                                −
                              </button>
                              <span className="w-6 text-center text-sm font-semibold tabular-nums">{cantidad}</span>
                              <button onClick={() => agregar(p)} className="grid size-10 place-items-center text-lg" aria-label={`Agregar uno de ${p.nombre}`}>
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>

      {/* Barra fija con el total cuando hay algo en el carrito */}
      <AnimatePresence>
        {unidades > 0 && (
          <motion.button
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            onClick={() => setCarritoAbierto(true)}
            className="fixed bottom-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] left-1/2 z-30 flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center justify-between rounded-full bg-brass py-3 pl-5 pr-3 font-medium text-bg shadow-2xl shadow-black/50"
          >
            <span>
              {unidades} {unidades === 1 ? 'producto' : 'productos'} · {precio(total)}
            </span>
            <span className="rounded-full bg-bg px-4 py-2 text-sm text-fg">Ver carrito</span>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  )
}
