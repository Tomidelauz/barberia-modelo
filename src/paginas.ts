import type { Modo } from './config'

export type PaginaId = 'inicio' | 'cortes' | 'reservar' | 'tienda' | 'ubicacion'

const todas: { id: PaginaId; titulo: string; soloTienda?: boolean }[] = [
  { id: 'inicio', titulo: 'Inicio' },
  { id: 'tienda', titulo: 'Tienda', soloTienda: true },
  { id: 'reservar', titulo: 'Turnos' },
  { id: 'cortes', titulo: 'Cortes' },
  { id: 'ubicacion', titulo: 'Ubicación' },
]

export const paginasDe = (modo: Modo) => todas.filter((p) => !p.soloTienda || modo === 'tienda')

/** Orden global: define hacia qué lado se desliza cada cambio de pantalla. */
export const orden: PaginaId[] = todas.map((p) => p.id)

export const leerPagina = (): PaginaId => {
  const h = location.hash.slice(1) as PaginaId
  return orden.includes(h) ? h : 'inicio'
}

export const irA = (id: PaginaId) => {
  if (leerPagina() === id) return
  history.pushState(null, '', id === 'inicio' ? location.pathname + location.search : `#${id}`)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/** Servicio elegido desde otra pantalla, para que la reserva arranque con él ya marcado. */
let servicioPendiente: string | null = null
export const reservarServicio = (id: string) => {
  servicioPendiente = id
  window.dispatchEvent(new CustomEvent('reservar', { detail: id }))
  irA('reservar')
}
export const verServicioPendiente = () => servicioPendiente
export const limpiarServicioPendiente = () => {
  servicioPendiente = null
}
