import Image from "next/image";
import { servicios } from "@/content/servicios";
import { otrosServicios } from "@/content/sitio";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

export function Servicios() {
  return (
    <section id="servicios" className="contenedor pt-[60px] md:pt-[88px] lg:pt-[120px]">
      <h2 className="titulo">¿Qué necesitas?</h2>
      <div className="mt-7 grid gap-[34px] md:mt-12 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
        {servicios.map((s) => (
          <article key={s.nombre}>
            <Image
              src={s.foto}
              alt={s.alt}
              placeholder="blur"
              sizes="(min-width: 1440px) 620px, (min-width: 768px) 45vw, 100vw"
              className="aspect-[3/2] w-full object-cover"
            />
            <div className="mt-3.5 md:mt-5 lg:flex lg:items-start lg:justify-between lg:gap-6">
              <div>
                <h3 className="text-[25px] leading-[30px] font-extrabold lg:text-[30px] lg:leading-9">{s.nombre}</h3>
                <p className="mt-1.5">{s.texto}</p>
              </div>
              <EnlaceWhatsApp
                pedido={{ tipo: s.tipo }}
                className="inline-flex min-h-12 shrink-0 items-center font-bold text-azul underline underline-offset-[5px] hover:text-noche"
              >
                {s.enlace}
              </EnlaceWhatsApp>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-[26px] border-t border-linea pt-[18px] md:mt-16 md:pt-6 md:text-[20px] md:leading-[30px]">
        <strong>También hacemos</strong> {otrosServicios}
      </p>
    </section>
  );
}
