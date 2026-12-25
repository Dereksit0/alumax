import type { StaticImageData } from "next/image";
import cancelDeCuadros from "@/assets/fotos/trabajo-cancel-de-cuadros.jpg";
import cancelEnEsquina from "@/assets/fotos/trabajo-cancel-en-esquina.jpg";
import puertaCorredizaNegra from "@/assets/fotos/trabajo-puerta-corrediza-negra.jpg";
import puertaDeCuadros from "@/assets/fotos/trabajo-puerta-de-cuadros.jpg";
import puertaDePatio from "@/assets/fotos/trabajo-puerta-de-patio.jpg";
import puertaYVentana from "@/assets/fotos/trabajo-puerta-y-ventana.jpg";
import puertasGemelas from "@/assets/fotos/trabajo-puertas-gemelas.jpg";
import techoDeVidrio from "@/assets/fotos/trabajo-techo-de-vidrio.jpg";
import ventanaConArco from "@/assets/fotos/trabajo-ventana-con-arco.jpg";
import ventanaCorrediza from "@/assets/fotos/trabajo-ventana-corrediza.jpg";
import ventanaDe2Hojas from "@/assets/fotos/trabajo-ventana-de-2-hojas.jpg";
import vidrioGrabado from "@/assets/fotos/trabajo-vidrio-grabado.jpg";

export const categorias = ["Ventanas", "Puertas", "Canceles", "Fachadas y domos"] as const;
export type Categoria = (typeof categorias)[number];

export type Trabajo = {
  id: string;
  categoria: Categoria;
  nombre: string;
  detalle: string;
  alt: string;
  foto: StaticImageData;
  /** Parte de la foto que se conserva al recortar (object-position). */
  encuadre: string;
};

/** Fotos reales de trabajos hechos por el taller. No agregar fotos generadas ni de otros negocios. */
export const trabajos: Trabajo[] = [
  {
    id: "puerta-corrediza-negra",
    categoria: "Puertas",
    nombre: "Puerta corrediza negra",
    detalle: "Aluminio negro con divisiones delgadas.",
    alt: "Puerta corrediza de aluminio negro en un patio",
    foto: puertaCorredizaNegra,
    encuadre: "60% 50%",
  },
  {
    id: "cancel-en-esquina",
    categoria: "Canceles",
    nombre: "Cancel en esquina",
    detalle: "Vidrio con franjas esmeriladas y riel negro.",
    alt: "Cancel de baño en esquina con vidrio esmerilado",
    foto: cancelEnEsquina,
    encuadre: "50% 30%",
  },
  {
    id: "ventana-con-arco",
    categoria: "Ventanas",
    nombre: "Ventana con arco",
    detalle: "Aluminio blanco, cuadrícula y arco superior.",
    alt: "Ventana de aluminio blanco con arco",
    foto: ventanaConArco,
    encuadre: "50% 50%",
  },
  {
    id: "puerta-de-cuadros",
    categoria: "Puertas",
    nombre: "Puerta de cuadros",
    detalle: "Aluminio blanco con vidrio esmerilado.",
    alt: "Puerta blanca con cuadros de vidrio en un muro rojo",
    foto: puertaDeCuadros,
    encuadre: "50% 20%",
  },
  {
    id: "ventana-corrediza",
    categoria: "Ventanas",
    nombre: "Ventana corrediza",
    detalle: "Aluminio blanco, cuatro hojas.",
    alt: "Ventana corrediza de cuatro hojas",
    foto: ventanaCorrediza,
    encuadre: "40% 40%",
  },
  {
    id: "techo-de-vidrio",
    categoria: "Fachadas y domos",
    nombre: "Techo de vidrio",
    detalle: "Paneles de vidrio reflejante.",
    alt: "Techo de vidrio que refleja el cielo",
    foto: techoDeVidrio,
    encuadre: "50% 60%",
  },
  {
    id: "cancel-de-cuadros",
    categoria: "Canceles",
    nombre: "Cancel de cuadros",
    detalle: "Aluminio claro con vidrio azul.",
    alt: "Cancel de baño de cuadros con vidrio azul",
    foto: cancelDeCuadros,
    encuadre: "60% 40%",
  },
  {
    id: "puerta-de-patio",
    categoria: "Puertas",
    nombre: "Puerta de patio",
    detalle: "Aluminio blanco con divisiones.",
    alt: "Puerta corrediza blanca hacia un patio",
    foto: puertaDePatio,
    encuadre: "70% 50%",
  },
  {
    id: "vidrio-grabado",
    categoria: "Fachadas y domos",
    nombre: "Vidrio grabado",
    detalle: "Fachada con figuras grabadas en el vidrio.",
    alt: "Fachada de una capilla con figuras grabadas en el vidrio",
    foto: vidrioGrabado,
    encuadre: "50% 60%",
  },
  {
    id: "ventana-de-2-hojas",
    categoria: "Ventanas",
    nombre: "Ventana de 2 hojas",
    detalle: "Aluminio blanco con vidrio oscuro.",
    alt: "Ventana blanca de dos hojas en un muro rojo",
    foto: ventanaDe2Hojas,
    encuadre: "50% 50%",
  },
  {
    id: "puertas-gemelas",
    categoria: "Puertas",
    nombre: "Puertas gemelas",
    detalle: "Aluminio blanco con vidrio oscuro.",
    alt: "Dos puertas blancas con vidrio oscuro",
    foto: puertasGemelas,
    encuadre: "50% 40%",
  },
  {
    id: "puerta-y-ventana",
    categoria: "Puertas",
    nombre: "Puerta y ventana",
    detalle: "Aluminio negro sobre fachada de piedra.",
    alt: "Puerta y ventana de aluminio negro en una fachada de piedra",
    foto: puertaYVentana,
    encuadre: "70% 40%",
  },
];
