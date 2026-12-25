import { negocio } from "@/content/sitio";

type Pedido = { tipo?: string; medidas?: string; zona?: string };

/** Arma el enlace de WhatsApp con el mensaje listo. Lo que falte queda en blanco para que el cliente lo llene. */
export function enlaceWhatsApp({ tipo = "", medidas = "", zona = "" }: Pedido = {}) {
  const mensaje = [
    "Hola, Alumax. Quiero una cotización gratis.",
    `Tipo de trabajo: ${tipo}`,
    `Medidas aproximadas: ${medidas}`,
    `Zona o colonia: ${zona}`,
    "Les mando una foto del espacio.",
  ].join("\n");
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** "1.50 m de ancho por 1.20 m de alto", o solo la medida que haya. */
export function textoMedidas(nombres: readonly string[], valores: readonly string[]) {
  return nombres
    .map((nombre, i) => valores[i].trim() && `${valores[i].trim()} de ${nombre.toLowerCase()}`)
    .filter(Boolean)
    .join(" por ");
}
