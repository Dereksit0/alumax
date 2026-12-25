"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { categorias, trabajos, type Categoria, type Trabajo } from "@/content/trabajos";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

const filtros = ["Todos", ...categorias] as const;
type Filtro = "Todos" | Categoria;

/** Milisegundos que dura cada foto: al pasar sola y cuando el visitante la eligió. */
const DURA_SOLA = 4000;
const DURA_ELEGIDA = 12000;

type Vista = {
  indice: number;
  /** Quién puso la foto: el reloj, un filtro o el visitante al elegirla. */
  origen: "reloj" | "filtro" | "visitante";
  /** La foto anterior se queda debajo mientras aparece la nueva. */
  saliente?: Trabajo;
};

export function Trabajos() {
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const [vista, setVista] = useState<Vista>({ indice: 0, origen: "filtro" });
  const foto = useRef<HTMLDivElement>(null);

  const visibles = filtro === "Todos" ? trabajos : trabajos.filter((t) => t.categoria === filtro);
  const actual = visibles[vista.indice];
  const siguiente = visibles[(vista.indice + 1) % visibles.length];

  const ver = (indice: number, origen: Vista["origen"]) =>
    setVista({ indice: (indice + visibles.length) % visibles.length, origen, saliente: actual });
  const mover = (paso: number) => ver(vista.indice + paso, "visitante");
  const pasarSola = useEffectEvent(() => ver(vista.indice + 1, "reloj"));

  // Las fotos pasan solas. Si algo las detiene, la cuenta empieza de nuevo.
  useEffect(() => {
    const dura = vista.origen === "visitante" ? DURA_ELEGIDA : DURA_SOLA;
    let lleva = 0;
    const reloj = setInterval(() => {
      lleva = foto.current && puedePasar(foto.current) ? lleva + 500 : 0;
      if (lleva >= dura) pasarSola();
    }, 500);
    return () => clearInterval(reloj);
  }, [vista]);

  return (
    <section id="trabajos" className="pt-16 md:pt-24 lg:pt-32">
      <div className="contenedor flex flex-col gap-[18px] md:gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
        <div>
          <h2 className="titulo max-md:max-w-[260px]">Trabajos que ya hicimos</h2>
          <p className="mt-2.5 md:mt-3.5 md:text-[20px] md:leading-[30px]">
            Elige una foto. Si te gusta, pide uno igual.
          </p>
        </div>
        <div role="group" aria-label="Filtrar trabajos" className="flex flex-wrap gap-2">
          {filtros.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filtro}
              onClick={() => {
                setFiltro(f);
                ver(0, "filtro");
              }}
              className="opcion min-h-12 px-4 text-[16px]"
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="contenedor mt-5 grid max-md:px-0 md:mt-10 lg:grid-cols-[1.4fr_1fr] lg:gap-10 xl:gap-12">
        {/* Solo se cargan la foto que se ve, la que se va y la que sigue, para que el cambio no parpadee. */}
        <div ref={foto} className="relative isolate h-[440px] md:h-[560px] lg:h-[700px]">
          {trabajos
            .filter((t) => t === actual || t === siguiente || t === vista.saliente)
            .map((t) => (
              <Image
                key={t.id}
                src={t.foto}
                alt={t === actual ? t.alt : ""}
                aria-hidden={t !== actual}
                placeholder="blur"
                sizes="(min-width: 1440px) 740px, (min-width: 1024px) 53vw, 100vw"
                style={{ objectPosition: t.encuadre }}
                className={`absolute inset-0 size-full object-cover transition-opacity motion-reduce:transition-none ${
                  t === actual ? "z-1 duration-500 starting:opacity-0" : "opacity-0 delay-500 duration-0"
                }`}
              />
            ))}
        </div>

        <div className="flex flex-col px-5 pt-[18px] md:px-0 md:pt-6 lg:justify-between lg:gap-7 lg:pt-0">
          <div>
            <div className="flex items-start justify-between gap-4 lg:block">
              <div className="hidden items-center justify-between lg:flex">
                <span className="font-semibold text-gris-texto">{actual.categoria}</span>
                <Flechas mover={mover} />
              </div>
              {/* Los textos van encimados y se reserva el alto del más largo: así la página no brinca al cambiar la foto. */}
              <div
                aria-live={vista.origen === "reloj" ? "off" : "polite"}
                className="grid min-h-[86px] lg:mt-5 lg:min-h-[148px]"
              >
                {visibles.map((t) => (
                  <div key={t.id} className={`col-start-1 row-start-1 ${t === actual ? "" : "invisible"}`}>
                    <h3 className="text-[25px] leading-[30px] font-extrabold text-balance lg:text-[clamp(30px,2.8vw,40px)] lg:leading-[1.1] lg:tracking-[-0.6px]">
                      {t.nombre}
                    </h3>
                    <p className="mt-1 lg:mt-3 lg:text-[20px] lg:leading-[30px]">{t.detalle}</p>
                  </div>
                ))}
              </div>
              <div className="lg:hidden">
                <Flechas mover={mover} />
              </div>
            </div>
            <EnlaceWhatsApp
              pedido={{ tipo: `Uno como el de su página, "${actual.nombre}"` }}
              className="boton-azul mt-3.5 flex min-h-[54px] px-8 text-[18px] lg:mt-5 lg:inline-flex lg:min-h-[60px] lg:text-[20px]"
            >
              Quiero uno así
            </EnlaceWhatsApp>
          </div>

          <div className="mt-5 grid grid-cols-4 gap-1.5 md:grid-cols-6 md:gap-2 lg:mt-0 lg:grid-cols-4">
            {visibles.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={i === vista.indice}
                aria-label={t.nombre}
                onClick={() => ver(i, "visitante")}
                className="h-[84px] overflow-hidden border-azul opacity-80 -outline-offset-4! hover:opacity-100 aria-pressed:border-4 aria-pressed:opacity-100 md:h-[108px]"
              >
                <Image
                  src={t.foto}
                  alt=""
                  sizes="(min-width: 768px) 170px, 25vw"
                  style={{ objectPosition: t.encuadre }}
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * La foto no cambia si no está a la vista, si el mouse está en "Quiero uno así" (para que siempre pidan la que ven),
 * si navegan con teclado o si el visitante desactivó las animaciones en su equipo.
 */
function puedePasar(foto: HTMLElement) {
  const { top, bottom, height } = foto.getBoundingClientRect();
  const aLaVista = Math.min(bottom, innerHeight) - Math.max(top, 0) > height / 3;
  return (
    aLaVista &&
    !document.hidden &&
    !foto.closest("section")?.querySelector("a:hover, :focus-visible") &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function Flechas({ mover }: { mover: (paso: number) => void }) {
  return (
    <div className="flex shrink-0 gap-2">
      {[
        { paso: -1, nombre: "Trabajo anterior", trazo: "M14 3L6 11L14 19" },
        { paso: 1, nombre: "Trabajo siguiente", trazo: "M8 3L16 11L8 19" },
      ].map((f) => (
        <button
          key={f.paso}
          type="button"
          aria-label={f.nombre}
          onClick={() => mover(f.paso)}
          className="flex size-[52px] items-center justify-center rounded-marca border-[1.5px] border-gris hover:bg-cristal"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d={f.trazo} fill="none" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </button>
      ))}
    </div>
  );
}
