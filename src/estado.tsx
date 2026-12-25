import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { negocio, productos, type Modo, type Producto } from './config'

type Item = { producto: Producto; cantidad: number }

type Estado = {
  modo: Modo
  setModo: (m: Modo) => void
  carrito: Item[]
  agregar: (p: Producto) => void
  cambiar: (id: string, delta: number) => void
  vaciar: () => void
  carritoAbierto: boolean
  setCarritoAbierto: (v: boolean) => void
  total: number
  unidades: number
}

const Ctx = createContext<Estado | null>(null)

const modoInicial = (): Modo => {
  const q = new URLSearchParams(location.search).get('modo')
  return q === 'turnos' || q === 'tienda' ? q : negocio.modo
}

export function EstadoProvider({ children }: { children: ReactNode }) {
  const [modo, setModoState] = useState<Modo>(modoInicial)
  const [carrito, setCarrito] = useState<Item[]>(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem('carrito') ?? '[]') as { id: string; cantidad: number }[]
      return guardado.flatMap(({ id, cantidad }) => {
        const producto = productos.find((p) => p.id === id)
        return producto ? [{ producto, cantidad }] : []
      })
    } catch {
      return []
    }
  })
  const [carritoAbierto, setCarritoAbierto] = useState(false)

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito.map((i) => ({ id: i.producto.id, cantidad: i.cantidad }))))
  }, [carrito])

  const setModo = (m: Modo) => {
    setModoState(m)
    const url = new URL(location.href)
    url.searchParams.set('modo', m)
    history.replaceState(null, '', url)
    if (m === 'turnos') setCarritoAbierto(false)
  }

  const valor = useMemo<Estado>(() => {
    const agregar = (p: Producto) =>
      setCarrito((c) => {
        const ya = c.find((i) => i.producto.id === p.id)
        return ya ? c.map((i) => (i === ya ? { ...i, cantidad: i.cantidad + 1 } : i)) : [...c, { producto: p, cantidad: 1 }]
      })
    const cambiar = (id: string, delta: number) =>
      setCarrito((c) =>
        c.map((i) => (i.producto.id === id ? { ...i, cantidad: i.cantidad + delta } : i)).filter((i) => i.cantidad > 0),
      )
    return {
      modo,
      setModo,
      carrito,
      agregar,
      cambiar,
      vaciar: () => setCarrito([]),
      carritoAbierto,
      setCarritoAbierto,
      total: carrito.reduce((s, i) => s + i.producto.precio * i.cantidad, 0),
      unidades: carrito.reduce((s, i) => s + i.cantidad, 0),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo, carrito, carritoAbierto])

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export const useEstado = () => {
  const v = useContext(Ctx)
  if (!v) throw new Error('useEstado fuera de EstadoProvider')
  return v
}
