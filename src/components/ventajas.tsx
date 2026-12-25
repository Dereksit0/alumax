import { ventajas } from "@/content/sitio";

export function Ventajas() {
  return (
    <section aria-label="Por qué Alumax" className="contenedor pt-6 md:pt-8">
      <dl className="grid grid-cols-2 gap-x-5 border-b border-linea md:grid-cols-4 md:gap-x-8 md:border-t">
        {ventajas.map((v) => (
          <div
            key={v.dato}
            className="flex flex-col-reverse justify-end border-t border-linea pt-[18px] pb-5 md:border-t-0 md:pt-7 md:pb-[30px]"
          >
            <dt>{v.texto}</dt>
            <dd className="text-[26px] leading-8 font-extrabold md:text-[clamp(26px,2.4vw,34px)] md:leading-[42px]">
              {v.dato}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
