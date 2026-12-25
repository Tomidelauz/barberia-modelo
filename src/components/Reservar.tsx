import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { barberos, linkWhatsApp, negocio, precio, servicios, type Barbero, type Servicio } from '../config'
import { limpiarServicioPendiente, verServicioPendiente } from '../paginas'
import { Flecha } from './Flecha'
import { Titulo } from './Titulo'

const servicioInicial = () => servicios.find((s) => s.id === verServicioPendiente()) ?? null

const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const DIAS_LARGOS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const ease = [0.2, 0.7, 0.2, 1] as const

/** Próximos días en los que abre la barbería */
function proximosDias(cantidad = 12) {
  const out: Date[] = []
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  while (out.length < cantidad) {
    if (negocio.agenda[d.getDay()]) out.push(new Date(d))
    d.setDate(d.getDate() + 1)
  }
  return out
}

/** Demo: marca algunos horarios como ocupados de forma estable (en producción viene de la agenda real). */
const ocupado = (clave: string) => {
  let h = 0
  for (const c of clave) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h % 10 < 3
}

function horarios(dia: Date, servicio: Servicio, barbero: Barbero) {
  const [abre, cierra] = negocio.agenda[dia.getDay()]
  const ahora = new Date()
  const out: { hora: string; libre: boolean }[] = []
  for (let m = abre * 60; m + servicio.min <= cierra * 60; m += negocio.intervaloMin) {
    const t = new Date(dia)
    t.setMinutes(m)
    if (t <= ahora) continue
    const hora = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
    const libre =
      barbero.id === 'cualquiera'
        ? barberos.slice(1).some((b) => !ocupado(`${dia.toDateString()}${hora}${b.id}`))
        : !ocupado(`${dia.toDateString()}${hora}${barbero.id}`)
    out.push({ hora, libre })
  }
  return out
}

const PASOS = ['Servicio', 'Barbero', 'Día y hora', 'Confirmar']

export function Reservar() {
  const [servicio, setServicio] = useState<Servicio | null>(servicioInicial)
  const [paso, setPaso] = useState(servicio ? 1 : 0)
  const [barbero, setBarbero] = useState<Barbero | null>(null)
  const dias = useMemo(() => proximosDias(), [])
  const [dia, setDia] = useState(dias[0])
  const [hora, setHora] = useState<string | null>(null)
  const [nombre, setNombre] = useState('')
  const [listo, setListo] = useState(false)

  // Llegar con un servicio ya elegido desde otra pantalla
  useEffect(() => {
    limpiarServicioPendiente()
    const on = (e: Event) => {
      const s = servicios.find((x) => x.id === (e as CustomEvent<string>).detail)
      if (s) {
        setServicio(s)
        setHora(null)
        setListo(false)
        setPaso(1)
      }
    }
    window.addEventListener('reservar', on)
    return () => window.removeEventListener('reservar', on)
  }, [])

  const slots = servicio && barbero ? horarios(dia, servicio, barbero) : []
  const fecha = `${DIAS[dia.getDay()]} ${dia.getDate()} de ${MESES[dia.getMonth()]}`

  const confirmar = () => {
    if (!servicio || !barbero || !hora || !nombre.trim()) return
    const texto = [
      'Hola! Quiero reservar un turno 💈',
      '',
      `*Nombre:* ${nombre.trim()}`,
      `*Servicio:* ${servicio.nombre} (${servicio.min} min)`,
      `*Barbero:* ${barbero.id === 'cualquiera' ? 'El primero que esté libre' : barbero.nombre}`,
      `*Día:* ${DIAS_LARGOS[dia.getDay()]} ${dia.getDate()} de ${MESES_LARGOS[dia.getMonth()]}`,
      `*Hora:* ${hora} h`,
      `*Precio:* ${precio(servicio.precio)}`,
      '',
      '¿Me lo confirman?',
    ].join('\n')
    window.open(linkWhatsApp(texto), '_blank', 'noopener')
    setListo(true)
  }

  const reiniciar = () => {
    setPaso(0)
    setServicio(null)
    setBarbero(null)
    setHora(null)
    setListo(false)
  }

  const resumen = [
    servicio && `${servicio.nombre} · ${precio(servicio.precio)}`,
    barbero && (barbero.id === 'cualquiera' ? 'Primero libre' : barbero.nombre),
    hora && `${fecha} · ${hora} h`,
  ]

  return (
    <section id="reservar" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <Titulo chico eyebrow="Sin llamar, sin esperar" bajada="Ves los horarios libres en vivo, elegís el tuyo y te llega la confirmación por WhatsApp.">
            Tu turno en <span className="text-brass">30 segundos</span>
          </Titulo>

          {/* Progreso + resumen: cada paso hecho se puede tocar para volver */}
          <ol className="hidden space-y-1 lg:block">
            {PASOS.map((p, i) => {
              const hecho = i < paso || listo
              return (
                <li key={p}>
                  <button
                    disabled={!hecho}
                    onClick={() => {
                      setListo(false)
                      setPaso(i)
                    }}
                    className="flex w-full items-center gap-4 rounded-lg py-2 text-left disabled:cursor-default"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border text-xs transition-colors duration-500 ${
                        hecho ? 'border-brass bg-brass text-bg' : i === paso ? 'border-brass text-brass' : 'border-line text-muted'
                      }`}
                    >
                      {hecho ? '✓' : i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-sm ${i === paso && !listo ? 'text-fg' : 'text-muted'}`}>{p}</span>
                      {hecho && resumen[i] && <span className="block truncate font-medium">{resumen[i]}</span>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        <div aria-live="polite" className="min-h-[30rem] rounded-2xl border border-line bg-bg p-5 shadow-[0_1px_0_rgb(255_255_255/0.04)_inset,0_30px_80px_-30px_rgb(0_0_0/0.8)] md:p-8">
          <AnimatePresence mode="wait">
            {listo ? (
              <motion.div
                key="listo"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease }}
                className="flex h-full min-h-[26rem] flex-col items-center justify-center text-center"
              >
                <svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-hidden>
                  <motion.circle cx="44" cy="44" r="40" stroke="var(--color-brass)" strokeWidth="2"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease }} />
                  <motion.path d="M28 45l11 11 21-23" stroke="var(--color-brass)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.55, ease }} />
                </svg>
                <h3 className="mt-6 font-display text-4xl">¡Listo, {nombre.trim().split(' ')[0]}!</h3>
                <p className="mt-3 max-w-sm text-muted">
                  Te abrimos WhatsApp con tu reserva: <span className="text-fg">{servicio?.nombre}</span>, {fecha} a las {hora} h. Enviá el mensaje y queda confirmada.
                </p>
                <button onClick={reiniciar} className="btn btn-ghost mt-8">
                  Hacer otra reserva
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={paso}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease }}
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <p className="eyebrow">
                    {paso < 3 ? `Paso ${paso + 1} de 3 · ${PASOS[paso]}` : 'Revisá y confirmá'}
                  </p>
                  {paso > 0 && (
                    <button onClick={() => setPaso(paso - 1)} className="-my-2 flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-muted hover:text-fg">
                      <Flecha dir="izq" size={16} /> Volver
                    </button>
                  )}
                </div>
                {/* Resumen compacto en móvil */}
                {paso > 0 && (
                  <p className="-mt-3 mb-6 truncate text-sm text-muted lg:hidden">{resumen.slice(0, paso).filter(Boolean).join(' · ')}</p>
                )}

                {paso === 0 && (
                  <div className="grid gap-2">
                    {servicios.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          setServicio(s)
                          setHora(null)
                          setPaso(1)
                        }}
                        className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors hover:border-brass ${
                          servicio?.id === s.id ? 'border-brass bg-brass/10' : 'border-line'
                        }`}
                      >
                        <span>
                          <span className="block font-medium">{s.nombre}</span>
                          <span className="text-sm text-muted">{s.min} min</span>
                        </span>
                        <span className="font-medium">{precio(s.precio)}</span>
                      </button>
                    ))}
                  </div>
                )}

                {paso === 1 && (
                  <div className="grid grid-cols-2 gap-3">
                    {barberos.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => {
                          setBarbero(b)
                          setHora(null)
                          setPaso(2)
                        }}
                        className={`group flex flex-col items-center rounded-xl border p-5 text-center transition-colors hover:border-brass ${
                          barbero?.id === b.id ? 'border-brass bg-brass/10' : 'border-line'
                        }`}
                      >
                        {b.img ? (
                          <img src={b.img} alt="" loading="lazy" className="size-20 rounded-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
                        ) : (
                          <span className="grid size-20 place-items-center rounded-full border border-dashed border-brass/60 font-display text-3xl text-brass">
                            ✦
                          </span>
                        )}
                        <span className="mt-4 font-medium">{b.nombre}</span>
                        <span className="text-sm text-muted">{b.rol}</span>
                      </button>
                    ))}
                  </div>
                )}

                {paso === 2 && (
                  <>
                    <div data-noswipe className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:-mx-8 md:px-8" role="radiogroup" aria-label="Día">
                      {dias.map((d) => {
                        const sel = d.getTime() === dia.getTime()
                        return (
                          <button
                            key={d.getTime()}
                            role="radio"
                            aria-checked={sel}
                            onClick={() => {
                              setDia(d)
                              setHora(null)
                            }}
                            className={`flex w-16 shrink-0 snap-start flex-col items-center rounded-xl border py-3 transition-colors ${
                              sel ? 'border-brass bg-brass text-bg' : 'border-line hover:border-brass'
                            }`}
                          >
                            <span className={`text-xs ${sel ? '' : 'text-muted'}`}>{DIAS[d.getDay()]}</span>
                            <span className="font-display text-2xl leading-tight">{d.getDate()}</span>
                            <span className={`text-[11px] ${sel ? '' : 'text-muted'}`}>{MESES[d.getMonth()]}</span>
                          </button>
                        )
                      })}
                    </div>

                    {slots.length === 0 ? (
                      <p className="mt-8 text-muted">No quedan horarios este día. Probá con el siguiente.</p>
                    ) : (
                      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Horario">
                        {slots.map((s) => (
                          <button
                            key={s.hora}
                            role="radio"
                            aria-checked={hora === s.hora}
                            disabled={!s.libre}
                            onClick={() => setHora(s.hora)}
                            className={`min-h-11 rounded-lg border text-sm tabular-nums transition-colors disabled:cursor-not-allowed disabled:border-transparent disabled:text-muted/40 disabled:line-through ${
                              hora === s.hora ? 'border-brass bg-brass text-bg' : 'border-line hover:border-brass'
                            }`}
                          >
                            {s.hora}
                          </button>
                        ))}
                      </div>
                    )}

                    <button disabled={!hora} onClick={() => setPaso(3)} className="btn btn-brass mt-8 w-full">
                      {hora ? `Continuar con las ${hora} h` : 'Elegí un horario'}
                    </button>
                  </>
                )}

                {paso === 3 && servicio && barbero && hora && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      confirmar()
                    }}
                  >
                    <dl className="divide-y divide-line rounded-xl border border-line px-4">
                      {[
                        ['Servicio', `${servicio.nombre} · ${servicio.min} min`],
                        ['Barbero', barbero.id === 'cualquiera' ? 'El primero libre' : barbero.nombre],
                        ['Cuándo', `${fecha} · ${hora} h`],
                        ['Total', precio(servicio.precio)],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 py-3">
                          <dt className="text-muted">{k}</dt>
                          <dd className={k === 'Total' ? 'font-display text-2xl text-brass' : 'font-medium'}>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <label className="mt-6 block">
                      <span className="text-sm text-muted">Tu nombre</span>
                      <input
                        required
                        autoComplete="name"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej: Juan Pérez"
                        className="mt-2 h-12 w-full rounded-lg border border-line bg-transparent px-4 outline-none transition-colors placeholder:text-muted/50 focus:border-brass"
                      />
                    </label>
                    <button type="submit" disabled={!nombre.trim()} className="btn btn-brass mt-6 w-full">
                      Confirmar por WhatsApp
                    </button>
                    <p className="mt-3 text-center text-xs text-muted">Se paga en el local. Podés cancelar hasta 2 h antes.</p>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
