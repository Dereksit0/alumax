import { pasos } from "@/content/sitio";

export function Pasos() {
  return (
    <section id="pasos" className="contenedor pt-16 md:pt-24 lg:pt-32">
      <h2 className="titulo">Cómo trabajamos</h2>
      <ol className="mt-[30px] md:mt-[52px] lg:grid lg:grid-cols-4">
        {pasos.map((p, i) => {
          const ultimo = i === pasos.length - 1;
          return (
            <li key={p.titulo} className="flex gap-4 lg:flex-col lg:gap-[22px]">
              <div aria-hidden="true" className="flex shrink-0 flex-col items-center lg:flex-row">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-azul text-[19px] font-extrabold text-azul lg:size-14 lg:text-[23px]">
                  {i + 1}
                </span>
                {!ultimo && <span className="w-0.5 grow bg-linea lg:h-0.5 lg:w-auto" />}
              </div>
              <div className={`pt-1.5 lg:pt-0 lg:pr-7 ${ultimo ? "" : "pb-[22px] lg:pb-0"}`}>
                <h3 className="text-[22px] leading-[30px] font-extrabold lg:text-[25px] lg:leading-[31px]">
                  {p.titulo}
                </h3>
                <p className="mt-1 lg:mt-2">{p.texto}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
