import { preguntas } from "@/content/sitio";

export function Preguntas() {
  return (
    <section className="contenedor py-14 md:py-20 lg:flex lg:gap-20 lg:pt-[120px] lg:pb-32">
      <h2 className="titulo mb-5 md:mb-8 lg:flex-1">Preguntas frecuentes</h2>
      <div className="border-b border-linea lg:flex-[1.6]">
        {preguntas.map((p, i) => (
          <details key={p.pregunta} open={i === 0} className="group border-t border-linea">
            <summary className="flex min-h-[58px] items-center justify-between gap-4 text-[18px] leading-6 font-bold md:min-h-[72px] md:text-[20px] md:leading-7">
              {p.pregunta}
              <span
                aria-hidden="true"
                className="text-[28px] font-normal text-azul transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <p className="pr-8 pb-5">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
