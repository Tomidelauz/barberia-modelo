import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { negocio, precio, servicios } from '../config'
import { useEstado } from '../estado'
import { irA, paginasDe } from '../paginas'
import { Flecha } from './Flecha'

const desde = Math.min(...servicios.map((s) => s.precio))

export function Hero() {
  const root = useRef<HTMLElement>(null)

  // Firma visual: una "navaja" de luz cruza la pantalla y abre la foto como un corte.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      // La línea arranca invisible (clase opacity-0) y al final se oculta del todo: nunca queda marcada.
      tl.fromTo('[data-navaja]', { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' })
        .fromTo('[data-foto]', { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.4, clearProps: 'clipPath' }, '-=0.2')
        .to('[data-navaja]', { autoAlpha: 0, duration: 0.5 }, '<0.2')
        .fromTo('[data-foto] img', { scale: 1.15 }, { scale: 1, duration: 2 }, '<')
        .fromTo(
          '[data-palabra]',
          { yPercent: 110, opacity: 0, filter: 'blur(8px)' },
          { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, stagger: 0.09 },
          '-=1.6',
        )
        .fromTo('[data-sube]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, '-=0.8')
    }, root)
    return () => mm.revert()
  }, [])

  const { modo } = useEstado()
  const proxima = paginasDe(modo)[1]
  const [a, b] = negocio.eslogan.split(' con ')

  return (
    <section ref={root} className="relative flex min-h-dvh items-end overflow-hidden pb-14 pt-28 md:items-center md:pb-0">
      {/* Foto: fondo completo en móvil, columna derecha en escritorio */}
      <div data-foto className="absolute inset-0 overflow-hidden md:left-auto md:w-[56%] md:[mask-image:linear-gradient(to_right,transparent,black_40%)]">
        <img
          src={negocio.heroImg}
          alt="Sillón de barbero de cuero frente a una pared de ladrillo"
          className="size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/20 md:bg-none" />
      </div>
      <div data-navaja className="invisible absolute inset-x-0 top-1/2 z-10 h-px origin-left opacity-0 bg-brass shadow-[0_0_24px_2px_var(--color-brass)]" />

      {/* Invita a pasar de pantalla hacia la derecha */}
      <button
        data-sube
        onClick={() => irA(proxima.id)}
        className="group absolute bottom-24 right-5 z-20 hidden items-center gap-4 md:right-8 md:flex"
      >
        <span className="text-right">
          <span className="block text-xs uppercase tracking-[0.2em] text-fg/70">Siguiente</span>
          <span className="block font-display text-3xl">{proxima.titulo}</span>
        </span>
        <span className="grid size-14 place-items-center rounded-full bg-brass text-bg transition-transform duration-300 group-hover:translate-x-1.5">
          <Flecha size={22} />
        </span>
      </button>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p data-sube className="eyebrow mb-6">
            {negocio.bajada} · {negocio.ciudad}
          </p>
          <h1 className="font-display text-[clamp(3.2rem,8.5vw,7.2rem)] !font-extrabold leading-[0.95] tracking-[-0.045em]">
            {[a, 'con'].map((w) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span data-palabra className="inline-block pr-[0.22em]">
                  {w}
                </span>
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span data-palabra className="inline-block text-brass">
                {b}
              </span>
            </span>
          </h1>
          <p data-sube className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {negocio.descripcion}
          </p>
          <div data-sube className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => irA('reservar')} className="btn btn-brass">
              Reservar turno
              <Flecha />
            </button>
            <button onClick={() => irA('cortes')} className="btn btn-ghost">
              Ver cortes
            </button>
          </div>
          <dl data-sube className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
            {[
              ['Desde', precio(desde)],
              ['Turnos', 'Online 24 h'],
              ['Abierto', 'Mar a sáb'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
