import { getImageProps } from "next/image";
import horizontal from "@/assets/fotos/portada-horizontal.jpg";
import vertical from "@/assets/fotos/portada-vertical.jpg";
import { portada } from "@/content/sitio";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

const alt = "Ventanal corredizo de aluminio negro abierto hacia un patio con bugambilia";

export function Portada() {
  // Cada pantalla descarga solo su foto: vertical en celular, horizontal en computadora.
  const comun = { alt, sizes: "100vw" };
  const pc = getImageProps({ ...comun, src: horizontal }).props;
  const { srcSet, ...cel } = getImageProps({ ...comun, src: vertical }).props;

  return (
    <section id="inicio" className="sobre-oscuro relative bg-[#2c3644] text-white">
      <picture>
        <source media="(min-width: 48rem)" srcSet={pc.srcSet} sizes="100vw" width={pc.width} height={pc.height} />
        {/* next/image no permite una foto distinta para cada pantalla; por eso aquí va un picture. */}
        <img
          {...cel}
          alt={alt}
          srcSet={srcSet}
          loading="eager"
          fetchPriority="high"
          className="block aspect-[1024/1626] w-full object-cover md:aspect-[16/9] md:max-h-[max(520px,calc(100svh-81px))] md:object-[50%_40%]"
        />
      </picture>

      <div
        aria-hidden="true"
        className="absolute top-0 left-0 hidden h-[72%] w-[40.5%] bg-linear-to-r from-noche/60 to-noche/0 [mask-image:linear-gradient(#000_80%,transparent)] md:block"
      />

      <div className="absolute inset-x-0 top-0 md:top-[12%]">
        <div className="contenedor pt-6 md:pt-0">
          <div className="md:w-[min(33vw,440px)]">
            <h1 className="text-[clamp(28px,9.2vw,44px)] leading-[1.08] font-extrabold tracking-[-0.5px] text-balance md:text-[clamp(30px,4.3vw,62px)] md:leading-[1.05] md:tracking-[-1px]">
              {portada.titulo}
            </h1>
            <p className="mt-2.5 mb-4 leading-[25px] text-balance md:mt-5 md:mb-7 md:text-[clamp(16px,1.4vw,20px)] md:leading-[1.45]">
              {portada.texto}
            </p>
            <EnlaceWhatsApp className="boton flex min-h-[54px] bg-white px-4 text-noche hover:bg-cristal md:inline-flex md:min-h-14 md:text-[16px] lg:px-6 lg:text-[18px]">
              {portada.boton}
            </EnlaceWhatsApp>
          </div>
        </div>
      </div>
    </section>
  );
}
