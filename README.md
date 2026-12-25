# Alumax, Vidrio y Aluminio

Página web de una sola sección larga para una vidriería de Chimalhuacán. Su único objetivo es que la gente pida su cotización por WhatsApp.

## Stack

| Pieza | Para qué |
| --- | --- |
| Next.js 16 (App Router) + React 19 | Página estática, rápida y lista para Google |
| TypeScript | Detecta errores antes de publicar |
| Tailwind CSS 4 | Colores y medidas de la marca en `src/app/globals.css` |
| `next/image` | Entrega cada foto en el tamaño y formato adecuados |
| Vercel | Hospedaje y publicación automática con cada push a `main` |

No usa base de datos, panel ni servidor propio: el cotizador arma el mensaje y abre WhatsApp. La página no guarda datos de nadie.

## Correr en tu computadora

Requiere Node.js 20.9 o más nuevo.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Página local con cambios en vivo |
| `npm run check` | Revisa código, tipos y compila. Córrelo antes de publicar |
| `npm run start` | Sirve la versión compilada |

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| Teléfono, horario, textos, garantía, preguntas | `src/content/sitio.ts` |
| Los 4 servicios y sus fotos | `src/content/servicios.ts` |
| La galería de trabajos | `src/content/trabajos.ts` |
| El mensaje de WhatsApp | `src/lib/whatsapp.ts` |
| Colores | `src/app/globals.css`, en `@theme` |
| Imagen que sale al compartir el enlace | `src/app/opengraph-image.jpg` |

### Agregar un trabajo a la galería

1. Guarda la foto en `src/assets/fotos/trabajo-nombre.jpg` (1600 px de lado mayor es suficiente).
2. Impórtala en `src/content/trabajos.ts` y copia uno de los bloques de la lista.
3. Ajusta `encuadre` si la foto se recorta mal.

## Publicar

Cada push a `main` publica en Vercel. Al comprar el dominio, define en Vercel la variable `NEXT_PUBLIC_SITE_URL` (ver `.env.example`) y vuelve a publicar.
