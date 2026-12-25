"use client";

import Image from "next/image";
import { useState } from "react";
import logo from "@/assets/logo/alumax-palabra.svg";
import { menu } from "@/content/sitio";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-cristal bg-white">
      <div className="contenedor flex items-center justify-between gap-8 py-2.5 md:py-3.5">
        <a href="#inicio" aria-label="Alumax, inicio" className="shrink-0">
          <Image src={logo} alt="Alumax" loading="eager" className="h-9 w-auto md:h-[46px]" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex lg:gap-9">
          {menu.map((m) => (
            <a key={m.href} href={m.href} className="inline-flex min-h-12 items-center font-semibold hover:text-azul">
              {m.texto}
            </a>
          ))}
          <EnlaceWhatsApp className="boton-azul min-h-[52px] px-5 lg:px-6">
            <span className="lg:hidden">Cotizar</span>
            <span className="hidden lg:inline">Cotizar por WhatsApp</span>
          </EnlaceWhatsApp>
        </nav>

        <button
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-celular"
          onClick={() => setAbierto(!abierto)}
          className="min-h-12 pr-1 pl-4 font-bold md:hidden"
        >
          {abierto ? "Cerrar" : "Menú"}
        </button>
      </div>

      <nav id="menu-celular" aria-label="Menú" hidden={!abierto} className="px-5 pb-3 md:hidden">
        {menu.map((m) => (
          <a
            key={m.href}
            href={m.href}
            onClick={() => setAbierto(false)}
            className="block border-t border-cristal py-3 font-semibold"
          >
            {m.texto}
          </a>
        ))}
      </nav>
    </header>
  );
}
