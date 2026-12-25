import { BotonFlotante } from "@/components/boton-flotante";
import { Cotizador } from "@/components/cotizador";
import { DatosNegocio } from "@/components/datos-negocio";
import { Encabezado } from "@/components/encabezado";
import { Experiencia } from "@/components/experiencia";
import { Pasos } from "@/components/pasos";
import { Pie } from "@/components/pie";
import { Portada } from "@/components/portada";
import { Preguntas } from "@/components/preguntas";
import { Servicios } from "@/components/servicios";
import { Trabajos } from "@/components/trabajos";
import { Ventajas } from "@/components/ventajas";

export default function Inicio() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-20 bg-white p-4 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Ir al contenido
      </a>
      <Encabezado />
      <main id="contenido">
        <Portada />
        <Ventajas />
        <Servicios />
        <Trabajos />
        <Pasos />
        <Experiencia />
        <Cotizador />
        <Preguntas />
      </main>
      <Pie />
      <BotonFlotante />
      <DatosNegocio />
    </>
  );
}
