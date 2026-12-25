import { linkWhatsApp, negocio } from '../config'
import { Titulo } from './Titulo'

export function Ubicacion() {
  return (
    <>
      <section id="ubicacion" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Titulo eyebrow="Pasá cuando quieras" bajada="¿Llegás sin turno? Preguntá igual: siempre intentamos hacerte un lugar.">
          Estamos a la vuelta, <span className="text-brass">con el café listo</span>
        </Titulo>
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="eyebrow !text-muted">Dirección</h3>
            <p className="mt-4 font-display text-3xl leading-tight">
              {negocio.direccion}
              <span className="block text-muted">{negocio.ciudad}</span>
            </p>
            <a href={negocio.mapaUrl} target="_blank" rel="noreferrer" className="btn btn-ghost mt-6">
              Cómo llegar
            </a>
          </div>
          <div>
            <h3 className="eyebrow !text-muted">Horarios</h3>
            <dl className="mt-4 divide-y divide-line">
              {negocio.horarios.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">{h.dias}</dt>
                  <dd className={h.horas === 'Cerrado' ? 'text-muted' : 'font-medium'}>{h.horas}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="eyebrow !text-muted">Contacto</h3>
            <p className="mt-4 text-muted">¿Dudas o algo especial? Escribinos y te respondemos rápido.</p>
            <a href={linkWhatsApp(`Hola! Te escribo desde la web de ${negocio.nombre}.\n\n*Consulta:* `)} target="_blank" rel="noreferrer" className="btn btn-brass mt-6">
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:px-8">
          <span>
            <span className="font-display text-2xl text-fg">{negocio.nombre}</span> · {negocio.bajada}
          </span>
          <span>© {new Date().getFullYear()} · Hecho por PC Solutions</span>
        </div>
      </footer>
    </>
  )
}
