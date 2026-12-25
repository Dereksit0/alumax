import Image from "next/image";
import taller from "@/assets/fotos/taller.jpg";
import { experiencia } from "@/content/sitio";

export function Experiencia() {
  return (
    <section className="contenedor py-16 max-md:px-0 max-md:pb-14 md:py-24 lg:flex lg:items-center lg:gap-20 lg:py-32">
      <Image
        src={taller}
        alt="Manos armando la esquina de un marco de aluminio negro en el taller"
        placeholder="blur"
        sizes="(min-width: 1440px) 600px, (min-width: 1024px) 45vw, 100vw"
        className="aspect-[5/4] w-full min-w-0 object-cover object-[50%_65%] md:aspect-[16/9] lg:aspect-auto lg:h-[620px] lg:flex-1"
      />
      <div className="px-5 pt-7 md:px-0 lg:flex-1 lg:pt-0">
        <h2 className="titulo">{experiencia.titulo}</h2>
        <p className="mt-3.5 text-[18px] leading-7 md:mt-6 md:text-[21px] md:leading-[33px]">{experiencia.texto}</p>
        <p className="mt-[18px] border-t border-linea pt-[18px] md:mt-7 md:pt-6 md:text-[20px] md:leading-[30px]">
          <strong>{experiencia.garantia.fuerte}</strong> {experiencia.garantia.resto}
        </p>
      </div>
    </section>
  );
}
