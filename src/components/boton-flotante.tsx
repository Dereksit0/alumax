import Image from "next/image";
import icono from "@/assets/logo/whatsapp.svg";
import { botonFlotante } from "@/content/sitio";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

/** Círculo de WhatsApp. Con el mouse o el teclado encima, se abre hacia la izquierda y muestra el mensaje. */
export function BotonFlotante() {
  return (
    <aside aria-label="Contacto rápido">
      <EnlaceWhatsApp className="group fixed right-5 bottom-[calc(20px+env(safe-area-inset-bottom))] z-10 flex items-center rounded-full bg-white p-[3px] shadow-[0_2px_8px_rgb(14_44_80/0.28)] md:right-[30px] md:bottom-8">
        <span className="grid grid-cols-[0fr] justify-end transition-[grid-template-columns] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] motion-reduce:transition-none">
          <span className="overflow-hidden whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
            <span className="pr-3 pl-5 text-[18px] font-bold">{botonFlotante}</span>
          </span>
        </span>
        <span className="flex size-14 items-center justify-center rounded-full bg-whatsapp md:size-[66px]">
          <Image
            src={icono}
            alt=""
            className="size-8 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none md:size-[37px]"
          />
        </span>
      </EnlaceWhatsApp>
    </aside>
  );
}
