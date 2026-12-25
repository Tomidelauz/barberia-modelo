import { motion } from 'motion/react'
import type { Modo } from '../config'
import { useEstado } from '../estado'

const opciones: [Modo, string][] = [
  ['turnos', 'Solo turnos'],
  ['tienda', 'Turnos + tienda'],
]

/** Solo para mostrarle la demo al cliente: alterna entre las dos versiones de la web. */
export function SelectorDemo() {
  const { modo, setModo } = useEstado()
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.4, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-line bg-bg/85 p-1 pl-4 text-sm shadow-2xl shadow-black/60 backdrop-blur-xl" role="radiogroup" aria-label="Versión de la web">
        <span className="mr-2 hidden text-xs uppercase tracking-[0.2em] text-muted sm:inline">Versión</span>
        {opciones.map(([v, t]) => (
          <button
            key={v}
            role="radio"
            aria-checked={modo === v}
            onClick={() => setModo(v)}
            className={`relative min-h-10 whitespace-nowrap rounded-full px-4 transition-colors ${modo === v ? 'text-bg' : 'text-muted hover:text-fg'}`}
          >
            {modo === v && (
              <motion.span layoutId="modo" className="absolute inset-0 rounded-full bg-brass" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
