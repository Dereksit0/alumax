/**
 * Todos los textos y datos del negocio viven aquí.
 * Para cambiar un dato (teléfono, horario, garantía) se edita solo este archivo.
 */

export const negocio = {
  nombre: "Alumax",
  descriptor: "Vidrio y Aluminio",
  whatsapp: "525657145984",
  whatsappVisible: "56 5714 5984",
  localidad: "Chimalhuacán",
  estado: "Estado de México",
  horario: "Lunes a sábado, de 9 a. m. a 6 p. m.",
  pago: "Pago por transferencia o en efectivo",
} as const;

export const seo = {
  titulo: "Alumax | Ventanas, puertas y canceles a tu medida en Edomex y CDMX",
  descripcion:
    "Ventanas de aluminio, puertas, canceles de baño y barandales de acero inoxidable a tu medida. Más de 30 años de experiencia. Cotiza gratis por WhatsApp.",
} as const;

export const menu = [
  { texto: "Trabajos", href: "#trabajos" },
  { texto: "Servicios", href: "#servicios" },
  { texto: "Cómo trabajamos", href: "#pasos" },
] as const;

export const portada = {
  titulo: "Ventanas, puertas y canceles a tu medida",
  texto: "Fabricamos e instalamos en todo el Edomex y CDMX.",
  boton: "Cotiza gratis por WhatsApp",
} as const;

/** Lo que dice el botón flotante al pasar el mouse. */
export const botonFlotante = "Cotiza por WhatsApp";

export const ventajas = [
  { dato: "Gratis", texto: "Tu cotización" },
  { dato: "1 año", texto: "Garantía en herrajes" },
  { dato: "+30 años", texto: "De experiencia" },
  { dato: "Vamos a ti", texto: "Edomex y CDMX" },
] as const;

export const otrosServicios = "domos y techos de vidrio, espejos, vidrio a la medida y fachadas.";

export const pasos = [
  { titulo: "Escríbenos", texto: "Mándanos por WhatsApp qué necesitas, medidas aproximadas y tu colonia." },
  { titulo: "Te cotizamos gratis", texto: "Vamos a tu domicilio a tomar medidas, sin costo." },
  { titulo: "Apartas con el 50%", texto: "Por transferencia o en efectivo." },
  { titulo: "Fabricamos e instalamos", texto: "Tu trabajo queda puesto y con 1 año de garantía en herrajes." },
] as const;

export const experiencia = {
  titulo: "Más de 30 años de experiencia",
  texto:
    "Somos un taller de Chimalhuacán. Aquí fabricamos, y de aquí salimos a instalar en todo el Edomex y CDMX.",
  garantia: { fuerte: "Garantía de 1 año", resto: "en herrajes." },
} as const;

/** Los botones del cotizador. Cada tipo pide sus dos medidas, con un ejemplo, y muestra su dibujo. */
export const tiposDeTrabajo = [
  { nombre: "Ventana de aluminio", dibujo: "ventana", medidas: ["Ancho", "Alto"], ejemplos: ["1.50 m", "1.20 m"] },
  { nombre: "Puerta", dibujo: "puerta", medidas: ["Ancho", "Alto"], ejemplos: ["0.90 m", "2.10 m"] },
  { nombre: "Cancel de baño", dibujo: "cancel", medidas: ["Ancho", "Alto"], ejemplos: ["1.50 m", "1.90 m"] },
  { nombre: "Barandal", dibujo: "barandal", medidas: ["Largo", "Alto"], ejemplos: ["3.00 m", "0.90 m"] },
  { nombre: "Domo o techo", dibujo: "domo", medidas: ["Largo", "Ancho"], ejemplos: ["3.00 m", "2.00 m"] },
  { nombre: "Espejo", dibujo: "espejo", medidas: ["Ancho", "Alto"], ejemplos: ["0.80 m", "1.20 m"] },
  { nombre: "Vidrio a la medida", dibujo: "vidrio", medidas: ["Ancho", "Alto"], ejemplos: ["1.00 m", "0.60 m"] },
  { nombre: "Fachada", dibujo: "fachada", medidas: ["Ancho", "Alto"], ejemplos: ["4.00 m", "2.50 m"] },
] as const;
export type TipoDeTrabajo = (typeof tiposDeTrabajo)[number];

export const preguntas = [
  { pregunta: "¿La cotización tiene costo?", respuesta: "No, es gratis y la pides por WhatsApp." },
  {
    pregunta: "¿Qué necesito para cotizar?",
    respuesta:
      "El tipo de trabajo, las medidas aproximadas y tu zona o colonia. Una foto del espacio ayuda mucho.",
  },
  {
    pregunta: "¿Hasta dónde van?",
    respuesta: "A todo el Estado de México y la Ciudad de México. El taller está en Chimalhuacán.",
  },
  { pregunta: "¿Van a tomar medidas?", respuesta: "Sí. Vamos a tu domicilio y no tiene costo." },
  { pregunta: "¿Qué garantía tienen?", respuesta: "1 año en herrajes." },
  { pregunta: "¿Cómo se paga?", respuesta: "Con 50% de anticipo, por transferencia o en efectivo." },
] as const;
