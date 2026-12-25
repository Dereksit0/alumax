import type { StaticImageData } from "next/image";
import barandal from "@/assets/fotos/servicio-barandal.jpg";
import cancel from "@/assets/fotos/servicio-cancel.jpg";
import puerta from "@/assets/fotos/servicio-puerta.jpg";
import ventana from "@/assets/fotos/servicio-ventana.jpg";

export type Servicio = {
  nombre: string;
  texto: string;
  enlace: string;
  /** Lo que aparece como "Tipo de trabajo" en el mensaje de WhatsApp. */
  tipo: string;
  foto: StaticImageData;
  alt: string;
};

export const servicios: Servicio[] = [
  {
    nombre: "Ventanas de aluminio",
    texto: "Corredizas, fijas o con cuadrícula, al tamaño de tu espacio.",
    enlace: "Cotizar una ventana",
    tipo: "Ventana de aluminio",
    foto: ventana,
    alt: "Ventana corrediza de aluminio negro en una sala con mucha luz",
  },
  {
    nombre: "Puertas",
    texto: "Para entrada, patio, baño o local, en blanco o negro.",
    enlace: "Cotizar una puerta",
    tipo: "Puerta",
    foto: puerta,
    alt: "Puerta de aluminio negro con vidrio esmerilado",
  },
  {
    nombre: "Canceles de baño",
    texto: "Rectos o en esquina, con vidrio claro o esmerilado.",
    enlace: "Cotizar un cancel",
    tipo: "Cancel de baño",
    foto: cancel,
    alt: "Cancel de baño corredizo de vidrio templado",
  },
  {
    nombre: "Barandales de acero inoxidable",
    texto: "Para escaleras, balcones y terrazas.",
    enlace: "Cotizar un barandal",
    tipo: "Barandal de acero inoxidable",
    foto: barandal,
    alt: "Barandal de acero inoxidable en una escalera",
  },
];
