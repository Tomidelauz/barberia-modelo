# Barbería modelo

Web de muestra para barberías, con turnos y tienda. El cliente elige servicio, barbero y horario, y el pedido sale armado por WhatsApp.

**[Abrir la muestra](https://modelobarberia-tienda.vercel.app)**

<a href="https://modelobarberia-tienda.vercel.app"><img src="docs/portada.webp" width="100%" alt="Barbería modelo en la compu y en el celular"></a>

> Es una muestra: el negocio, los barberos y los precios son inventados, y los horarios ocupados están simulados.

## Qué hace

- **Turnos en cuatro pasos:** servicio, barbero, día y hora, y confirmación por WhatsApp.
- **Tienda** con buscador, categorías y carrito, que recuerda lo que elegiste.
- **Dos versiones:** solo turnos, o turnos con tienda.
- **Cada sección en su pantalla**, con transiciones entre una y otra.

<img src="docs/turnos.webp" width="49%" alt="Elegir el servicio para sacar un turno"> <img src="docs/tienda.webp" width="49%" alt="Tienda con buscador y categorías">

## Adaptarla a un negocio

Todo lo que cambia de un cliente a otro está en [`src/config.ts`](src/config.ts): nombre, contacto, servicios, precios, horarios, productos y fotos. El resto del código no se toca.

## Usarla en tu computadora

Hace falta Node.js 22 o más nuevo.

```bash
npm install
npm run dev
```

## Con qué está hecho

React, TypeScript, Vite, Tailwind CSS, Motion y GSAP. Las fotos son de [Unsplash](https://unsplash.com).

---

Hecho por **[Tomás de la Uz](https://tomasdelauz.vercel.app)**. Más proyectos en [mi perfil](https://github.com/Tomidelauz).
