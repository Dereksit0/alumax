import type { TipoDeTrabajo } from "@/content/sitio";

type Dibujo = {
  /** Lo que se mide, dentro de un lienzo de 350 x 212: [x, y, ancho, alto]. */
  caja: [number, number, number, number];
  /** Grosor del marco. Sin él no se dibuja, como en el barandal. */
  marco?: number;
  barras?: string;
  detalles: string;
};

const dibujos: Record<TipoDeTrabajo["dibujo"], Dibujo> = {
  ventana: { caja: [86, 14, 216, 142], marco: 5, barras: "M194 14V156", detalles: "M182 74V96M206 74V96" },
  puerta: { caja: [152, 14, 84, 142], marco: 5, barras: "M152 108H236", detalles: "M222 68V90" },
  cancel: {
    caja: [122, 14, 144, 142],
    marco: 3,
    barras: "M122 22H266M194 22V156",
    detalles: "M134 74V114M254 74V114M152 78L176 54M210 104L240 74",
  },
  barandal: {
    caja: [86, 72, 216, 84],
    barras: "M86 74.5H302M98 74V156M194 74V156M290 74V156",
    detalles: "M98 95H290M98 115H290M98 135H290",
  },
  domo: {
    caja: [86, 14, 216, 142],
    marco: 5,
    barras: "M86 14L140 85L86 156M302 14L248 85L302 156M140 85H248",
    detalles: "",
  },
  espejo: { caja: [146, 14, 96, 142], marco: 5, detalles: "M166 82L204 44M178 104L222 60" },
  vidrio: { caja: [94, 28, 200, 128], marco: 2.5, detalles: "M118 92L158 52M134 110L190 54" },
  fachada: {
    caja: [86, 14, 216, 142],
    marco: 5,
    barras: "M86 50H302M140 14V156M248 14V156M194 50V156",
    detalles: "M184 94V114M204 94V114",
  },
};

const texto = { textAnchor: "middle", fontSize: 17, fontWeight: 700, fill: "#1C579C" } as const;

type Props = { trabajo: TipoDeTrabajo; valores: readonly [string, string]; className: string };

/** El trabajo elegido con sus dos medidas; al escribirlas, aparecen en el dibujo. */
export function DibujoMedidas({ trabajo, valores, className }: Props) {
  const { caja, marco, barras, detalles } = dibujos[trabajo.dibujo];
  const [x, y, ancho, alto] = caja;
  const derecha = x + ancho;
  const abajo = y + alto;
  const [horizontal, vertical] = trabajo.medidas;

  return (
    <svg
      viewBox="0 0 350 212"
      role="img"
      aria-label={`Mide el ${horizontal.toLowerCase()} de lado a lado y el ${vertical.toLowerCase()} de arriba a abajo`}
      className={className}
    >
      {marco && <rect x={x} y={y} width={ancho} height={alto} fill="#fff" stroke="#0E2C50" strokeWidth={marco} />}
      <path d={detalles} stroke="#76838B" strokeWidth="4" />
      <path d={barras} fill="none" stroke="#0E2C50" strokeWidth="5" />
      <path
        d={`M${x} ${abajo + 20}H${derecha}m0 -8v16M${x} ${abajo + 12}v16M${x - 20} ${y}V${abajo}m-8 0h16M${x - 28} ${y}h16`}
        fill="none"
        stroke="#1C579C"
        strokeWidth="2.5"
      />
      <text x={x + ancho / 2} y={abajo + 48} {...texto}>
        {valores[0] || horizontal}
      </text>
      <text x={x - 48} y={y + alto / 2 + 6} transform={`rotate(-90 ${x - 48} ${y + alto / 2})`} {...texto}>
        {valores[1] || vertical}
      </text>
    </svg>
  );
}
