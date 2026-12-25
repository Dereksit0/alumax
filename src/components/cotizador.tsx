"use client";

import { useState } from "react";
import { tiposDeTrabajo } from "@/content/sitio";
import { textoMedidas } from "@/lib/whatsapp";
import { DibujoMedidas } from "./dibujo-medidas";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

export function Cotizador() {
  const [tipo, setTipo] = useState("");
  const [horizontal, setHorizontal] = useState("");
  const [vertical, setVertical] = useState("");
  const [zona, setZona] = useState("");

  // Mientras no elijan, se muestra la ventana y el mensaje deja el tipo en blanco.
  const trabajo = tiposDeTrabajo.find((t) => t.nombre === tipo) ?? tiposDeTrabajo[0];
  const valores = [horizontal, vertical] as const;

  return (
    <section id="cotiza" className="bg-cristal">
      <div className="contenedor py-[52px] md:py-20 lg:flex lg:gap-24 lg:py-[104px]">
        <div className="lg:flex-1">
          <h2 className="titulo text-azul">Arma tu cotización</h2>
          <p className="mt-3 max-w-[440px] md:mt-5 md:text-[21px] md:leading-8">
            Llena lo que sepas. Al final se abre WhatsApp con tu mensaje listo.
          </p>
          <DibujoMedidas trabajo={trabajo} valores={valores} className="mt-12 hidden max-w-[520px] lg:block" />
        </div>

        <div className="mt-7 md:mt-10 lg:mt-0 lg:flex-[1.2]">
          <fieldset>
            <legend className="text-[18px] font-bold md:text-[20px]">¿Qué trabajo necesitas?</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 md:mt-3.5 md:grid-cols-4 md:gap-2.5 lg:grid-cols-2 xl:grid-cols-4">
              {tiposDeTrabajo.map((t) => (
                <button
                  key={t.nombre}
                  type="button"
                  aria-pressed={t.nombre === tipo}
                  onClick={() => setTipo(t.nombre === tipo ? "" : t.nombre)}
                  className="opcion min-h-[52px] px-2 py-1.5 text-[16px] leading-5 md:min-h-[58px] md:text-[17px] md:leading-[22px]"
                >
                  {t.nombre}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-[18px] font-bold md:text-[20px]">Medidas aproximadas</legend>
            <DibujoMedidas
              trabajo={trabajo}
              valores={valores}
              className="mx-auto mt-1.5 w-[88%] max-w-[420px] lg:hidden"
            />
            <div className="mt-3 grid grid-cols-2 gap-3 md:gap-4">
              <Campo
                etiqueta={trabajo.medidas[0]}
                ejemplo={`Ej. ${trabajo.ejemplos[0]}`}
                valor={horizontal}
                cambiar={setHorizontal}
              />
              <Campo
                etiqueta={trabajo.medidas[1]}
                ejemplo={`Ej. ${trabajo.ejemplos[1]}`}
                valor={vertical}
                cambiar={setVertical}
              />
            </div>
          </fieldset>

          <div className="mt-5 md:mt-6">
            <Campo
              etiqueta="Zona o colonia"
              ejemplo="Colonia y municipio o alcaldía"
              valor={zona}
              cambiar={setZona}
              maximo={80}
            />
          </div>

          <div className="mt-6 gap-7 md:mt-8 md:flex md:items-center">
            <EnlaceWhatsApp
              pedido={{ tipo, medidas: textoMedidas(trabajo.medidas, valores), zona: zona.trim() }}
              className="boton-azul flex min-h-14 px-9 text-[18px] md:min-h-16 md:shrink-0 md:text-[20px]"
            >
              Enviar por WhatsApp
            </EnlaceWhatsApp>
            <p className="text-[16px] leading-6 max-md:mt-3 md:text-[17px]">
              En el chat puedes agregar una foto del espacio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type CampoProps = {
  etiqueta: string;
  ejemplo: string;
  valor: string;
  cambiar: (valor: string) => void;
  maximo?: number;
};

function Campo({ etiqueta, ejemplo, valor, cambiar, maximo = 12 }: CampoProps) {
  return (
    <label className="flex flex-col gap-1.5 font-semibold">
      {etiqueta}
      <input
        type="text"
        value={valor}
        maxLength={maximo}
        autoComplete="off"
        placeholder={ejemplo}
        onChange={(e) => cambiar(e.target.value)}
        className="campo"
      />
    </label>
  );
}
