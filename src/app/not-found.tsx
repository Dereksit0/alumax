import Link from "next/link";

export default function NoEncontrada() {
  return (
    <main className="contenedor flex min-h-dvh flex-col items-start justify-center gap-6">
      <h1 className="titulo">No encontramos esta página</h1>
      <Link href="/" className="boton-azul min-h-[54px] px-6">
        Ir al inicio
      </Link>
    </main>
  );
}
