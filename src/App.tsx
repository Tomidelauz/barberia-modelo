import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { negocio } from './config'
import { EstadoProvider, useEstado } from './estado'
import { irA, leerPagina, orden, paginasDe, type PaginaId } from './paginas'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Cortes } from './components/Cortes'
import { Reservar } from './components/Reservar'
import { Tienda } from './components/Tienda'
import { Carrito } from './components/Carrito'
import { Ubicacion } from './components/Ubicacion'
import { SelectorDemo } from './components/SelectorDemo'

const vistas: Record<PaginaId, () => ReactNode> = {
  inicio: () => <Hero />,
  cortes: () => <Cortes />,
  reservar: () => <Reservar />,
  tienda: () => <Tienda />,
  ubicacion: () => <Ubicacion />,
}

// Entra desde el lado hacia el que vas; la pantalla anterior sale por el lado opuesto.
const variantes = {
  entra: (d: number) => ({ x: `${d * 100}%`, opacity: 0.3 }),
  centro: { x: '0%', opacity: 1 },
  sale: (d: number) => ({ x: `${d * -100}%`, opacity: 0.3 }),
}

function Pagina() {
  const { modo } = useEstado()
  const paginas = paginasDe(modo)
  const [actual, setActual] = useState<PaginaId>(leerPagina)
  const [dir, setDir] = useState(1)
  const previa = useRef(actual)

  useEffect(() => {
    const on = () => {
      const nueva = leerPagina()
      setDir(orden.indexOf(nueva) >= orden.indexOf(previa.current) ? 1 : -1)
      previa.current = nueva
      setActual(nueva)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', on)
    window.addEventListener('popstate', on)
    return () => {
      window.removeEventListener('hashchange', on)
      window.removeEventListener('popstate', on)
    }
  }, [])

  // Si se pasa a "solo turnos" estando en la tienda, volver al inicio
  useEffect(() => {
    if (!paginas.some((p) => p.id === actual)) irA('inicio')
  }, [paginas, actual])

  const i = paginas.findIndex((p) => p.id === actual)
  const anterior = paginas[i - 1]
  const siguiente = paginas[i + 1]

  // Flechas del teclado para pasar de pantalla
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, [role=radiogroup], [role=tablist], [role=dialog]')) return
      if (e.key === 'ArrowRight' && siguiente) irA(siguiente.id)
      if (e.key === 'ArrowLeft' && anterior) irA(anterior.id)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [anterior, siguiente])

  return (
    <>
      <Nav actual={actual} />
      <main className="relative overflow-x-clip">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div
            key={actual}
            custom={dir}
            variants={variantes}
            initial="entra"
            animate="centro"
            exit="sale"
            transition={{ duration: 0.65, ease: [0.65, 0, 0.2, 1] }}
            style={{ touchAction: 'pan-y' }}
            onPanEnd={(e, info) => {
              // Deslizar con el dedo para cambiar de pantalla (salvo dentro de carruseles)
              if ((e.target as Element).closest('[data-noswipe]')) return
              if (Math.abs(info.offset.x) < 80 || Math.abs(info.offset.y) > 60) return
              const destino = info.offset.x < 0 ? siguiente : anterior
              if (destino) irA(destino.id)
            }}
            className="min-h-dvh w-full bg-bg"
          >
            <div className={actual === 'inicio' ? '' : 'pt-12 pb-16 lg:pt-0'}>{vistas[actual]()}</div>

          </motion.div>
        </AnimatePresence>
      </main>
      <Carrito />
      {negocio.selectorDemo && <SelectorDemo />}
    </>
  )
}

export default function App() {
  return (
    <EstadoProvider>
      <Pagina />
    </EstadoProvider>
  )
}
