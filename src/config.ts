/**
 * ÚNICO archivo a editar por cliente.
 * Cambiá nombre, contacto, precios, fotos y el modo, y la web queda lista.
 */

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export type Modo = 'turnos' | 'tienda'

export const negocio = {
  nombre: 'Tu Barbería',
  bajada: 'Barbería',
  eslogan: 'Cortes con oficio.',
  descripcion:
    'Fades prolijos, barba a navaja y el tiempo que tu corte necesita. Reservá en menos de un minuto.',
  /** 'turnos' = solo reservas · 'tienda' = reservas + catálogo de productos */
  modo: 'tienda' as Modo,
  /** Muestra el selector de modo (solo para la demo de ventas). Ponelo en false para clientes. */
  selectorDemo: true,
  whatsapp: '5492214388765', // sin + ni espacios (demo: WhatsApp de PC Solutions)
  instagram: 'tubarberia',
  direccion: 'Tu dirección 123',
  ciudad: 'Tu ciudad',
  mapaUrl: 'https://maps.google.com/',
  horarios: [
    { dias: 'Martes a viernes', horas: '10:00 – 20:00' },
    { dias: 'Sábados', horas: '09:00 – 18:00' },
    { dias: 'Domingo y lunes', horas: 'Cerrado' },
  ],
  /** Agenda: día de la semana (0 = domingo) → [apertura, cierre] en horas */
  agenda: { 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [9, 18] } as Record<number, [number, number]>,
  intervaloMin: 30,
  heroImg: img('1585747860715-2ba37e788b70', 1600),
}

export const servicios = [
  { id: 'corte', nombre: 'Corte clásico', detalle: 'Tijera y máquina, lavado y peinado.', min: 40, precio: 14000, img: img('1657105052497-f996284ffff8', 800) },
  { id: 'fade', nombre: 'Fade', detalle: 'Degradado a máquina con terminación a navaja.', min: 45, precio: 16000, img: img('1793844857636-2a9c6b2ed927', 800) },
  { id: 'barba', nombre: 'Barba', detalle: 'Perfilado, toalla caliente y aceite.', min: 30, precio: 10000, img: img('1599011176306-4a96f1516d4d', 800) },
  { id: 'combo', nombre: 'Corte + barba', detalle: 'El servicio completo. El más pedido.', min: 70, precio: 22000, img: img('1599351431202-1e0f0137899a', 800), destacado: true },
  { id: 'nino', nombre: 'Corte niño', detalle: 'Hasta 12 años, con paciencia.', min: 30, precio: 11000, img: img('1640301133543-41fe25ad6450', 800) },
]

export const barberos = [
  { id: 'cualquiera', nombre: 'El primero libre', rol: 'Más horarios disponibles', img: '' },
  { id: 'nico', nombre: 'Nico', rol: 'Fades y diseños', img: img('1605497788044-5a32c7078486', 400) },
  { id: 'facu', nombre: 'Facu', rol: 'Clásicos y tijera', img: img('1593702275687-f8b402bf1fb5', 400) },
  { id: 'lean', nombre: 'Lean', rol: 'Barbas y navaja', img: img('1517832606299-7ae9b720a186', 400) },
]

export const cortes = [
  { nombre: 'Textured crop', img: img('1792636893217-4a317c0e4661', 900) },
  { nombre: 'Mid fade', img: img('1788005163203-aeabacd76e45', 900) },
  { nombre: 'Barba completa', img: img('1630827020718-3433092696e7', 900) },
  { nombre: 'Clásico peinado', img: img('1578390432942-d323db577792', 900) },
  { nombre: 'Skin fade', img: img('1640301133543-41fe25ad6450', 900) },
  { nombre: 'Perfilado a navaja', img: img('1599351431202-1e0f0137899a', 900) },
]

export const productos = [
  { id: 'aceite', nombre: 'Aceite para barba', categoria: 'Barba', precio: 9500, detalle: '30 ml · cedro y bergamota', img: img('1673350963924-cb4267d9b6eb', 320) },
  { id: 'kit', nombre: 'Kit de afeitado', categoria: 'Accesorios', precio: 32000, detalle: 'Tijera, peine y navaja', img: img('1621605815971-fbc98d665033', 320) },
  { id: 'locion', nombre: 'Loción capilar', categoria: 'Pelo', precio: 12000, detalle: 'Hidrata sin apelmazar', img: img('1697301440098-a95844278c2b', 320) },
  { id: 'serum', nombre: 'Sérum crecimiento', categoria: 'Barba', precio: 14500, detalle: 'Uso diario, 50 ml', img: img('1671777786102-8da1b0bdc78f', 320) },
  { id: 'tonico', nombre: 'Tónico capilar', categoria: 'Pelo', precio: 11000, detalle: 'Refresca y fortalece', img: img('1630348051137-7723a55f3866', 320) },
  { id: 'balsamo', nombre: 'Bálsamo after shave', categoria: 'Barba', precio: 10500, detalle: 'Calma la piel post navaja', img: img('1620018646973-e3e257a1002c', 320) },
  { id: 'shampoo', nombre: 'Shampoo para barba', categoria: 'Barba', precio: 8900, detalle: 'Limpia sin resecar, 200 ml', img: img('1630457364520-039f69725470', 320) },
  { id: 'kitbarba', nombre: 'Kit barba completo', categoria: 'Accesorios', precio: 27500, detalle: 'Aceite, sérum y peine en caja', img: img('1671777787199-fe911096b445', 320) },
  { id: 'viaje', nombre: 'Aceite de viaje', categoria: 'Barba', precio: 6500, detalle: '10 ml · ideal para regalar', img: img('1673350963997-fc802e774580', 320) },
]

export type Servicio = (typeof servicios)[number]
export type Barbero = (typeof barberos)[number]
export type Producto = (typeof productos)[number]

export const precio = (n: number) =>
  n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })

export const linkWhatsApp = (texto: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`
