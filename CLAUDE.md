# Alumax: reglas del proyecto

Página de una vidriería en Chimalhuacán. Una sola página; el único objetivo es que pidan cotización por WhatsApp. El diseño ya está aprobado: no lo rediseñes sin que lo pidan.

## Comandos

- `npm run dev`: desarrollo
- `npm run check`: lint + tipos + build. Debe pasar antes de cada commit.

## Estructura

- `src/content/`: todos los textos y datos. Los componentes no llevan textos del negocio escritos a mano.
- `src/components/`: una sección por archivo. Solo `encabezado`, `trabajos` y `cotizador` son componentes de cliente.
- `src/lib/whatsapp.ts`: único lugar que arma enlaces de WhatsApp. Usa siempre `<EnlaceWhatsApp>`.
- `src/assets/`: fotos, logos y fuente, importados para que `next/image` los optimice.
- `marca/`: logos originales. No se usan en la página.

## Contenido

- No hablar de precios ni prometer tiempos de entrega.
- La garantía es de 1 año **en herrajes**. No escribir "garantía de 1 año" sin esa aclaración.
- De la dirección, decir solo Chimalhuacán.
- No inventar reseñas, clientes, cifras ni certificaciones.
- En "Trabajos que ya hicimos" solo van fotos reales del taller. Nunca imágenes generadas.
- Español de México, de tú, frases cortas.

## Diseño

- Colores: azul `#1C579C`, noche `#0E2C50`, gris `#76838B`, cristal `#D9E7F4`, blanco. Fuente Figtree.
- El verde `#25D366` es solo para el botón flotante de WhatsApp.
- Esquinas de 4 px. Sin degradados decorativos ni sombras, salvo la del botón flotante.
- Texto de 16 px o más; botones de 48 px de alto o más.
- Cambia de celular a computadora en `md` (768 px) y a dos columnas en `lg` (1024 px). Revisar en 320, 390, 768, 1024 y 1440 px.

## Técnica

- Todo es estático. No agregar base de datos, API ni librerías sin una razón concreta.
