import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { linkWhatsApp, precio } from '../config'
import { useEstado } from '../estado'

export function Carrito() {
  const { carrito, carritoAbierto, setCarritoAbierto, cambiar, total, vaciar } = useEstado()
  const [entrega, setEntrega] = useState<'retiro' | 'envio'>('retiro')

  useEffect(() => {
    if (!carritoAbierto) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCarritoAbierto(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [carritoAbierto, setCarritoAbierto])

  const pedir = () => {
    const texto = [
      'Hola! Quiero hacer un pedido de la tienda 🛍️',
      '',
      '*Productos:*',
      ...carrito.map(
        (i) =>
          `• ${i.producto.nombre} (${i.producto.categoria}) — Cantidad: ${i.cantidad} — ${precio(i.producto.precio * i.cantidad)}`,
      ),
      '',
      `*Total:* ${precio(total)}`,
      `*Entrega:* ${entrega === 'retiro' ? 'Retiro en el local' : 'Envío a domicilio (¿cuánto sale el envío?)'}`,
      '',
      '¿Me confirman disponibilidad?',
    ].join('\n')
    window.open(linkWhatsApp(texto), '_blank', 'noopener')
    vaciar()
    setCarritoAbierto(false)
  }

  return (
    <AnimatePresence>
      {carritoAbierto && (
        <>
          <motion.div
            key="fondo"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCarritoAbierto(false)}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Carrito"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-bg pb-[env(safe-area-inset-bottom)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-3xl">Tu carrito</h2>
              <button
                autoFocus
                onClick={() => setCarritoAbierto(false)}
                className="grid size-11 place-items-center rounded-full border border-line hover:border-brass"
                aria-label="Cerrar carrito"
              >
                ✕
              </button>
            </div>

            {carrito.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-muted">Todavía no agregaste nada.</p>
                <a href="#tienda" onClick={() => setCarritoAbierto(false)} className="btn btn-ghost">
                  Ver productos
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {carrito.map(({ producto: p, cantidad }) => (
                      <motion.li
                        key={p.id}
                        layout
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-4 overflow-hidden py-5"
                      >
                        <img src={p.img} alt="" className="size-20 shrink-0 rounded-md object-cover" />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex justify-between gap-3">
                            <span className="font-medium">{p.nombre}</span>
                            <span className="shrink-0">{precio(p.precio * cantidad)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button onClick={() => cambiar(p.id, -1)} className="grid size-9 place-items-center rounded-full border border-line hover:border-brass" aria-label={`Quitar uno de ${p.nombre}`}>
                              −
                            </button>
                            <span className="w-8 text-center tabular-nums">{cantidad}</span>
                            <button onClick={() => cambiar(p.id, 1)} className="grid size-9 place-items-center rounded-full border border-line hover:border-brass" aria-label={`Agregar uno de ${p.nombre}`}>
                              +
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="space-y-5 border-t border-line px-6 py-6">
                  <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Entrega">
                    {(
                      [
                        ['retiro', 'Retiro en local'],
                        ['envio', 'Envío a domicilio'],
                      ] as const
                    ).map(([v, t]) => (
                      <button
                        key={v}
                        role="radio"
                        aria-checked={entrega === v}
                        onClick={() => setEntrega(v)}
                        className={`min-h-11 rounded-lg border text-sm transition-colors ${entrega === v ? 'border-brass bg-brass/10 text-fg' : 'border-line text-muted'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted">Total</span>
                    <span className="font-display text-4xl text-brass">{precio(total)}</span>
                  </div>
                  <button onClick={pedir} className="btn btn-brass w-full">
                    Pedir por WhatsApp
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
