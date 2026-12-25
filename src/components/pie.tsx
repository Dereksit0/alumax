import Image from "next/image";
import logo from "@/assets/logo/alumax-logo-blanco.svg";
import { negocio } from "@/content/sitio";
import { EnlaceWhatsApp } from "./enlace-whatsapp";

export function Pie() {
  return (
    <footer className="sobre-oscuro bg-noche text-white">
      <div className="contenedor flex flex-col items-start pt-12 pb-[104px] lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pt-[72px] lg:pb-32">
        <Image
          src={logo}
          alt={`${negocio.nombre}, ${negocio.descriptor}`}
          className="h-auto w-[200px] lg:w-[220px] xl:w-[300px]"
        />
        <EnlaceWhatsApp className="mt-7 flex min-h-14 flex-col justify-center lg:order-last lg:mt-0">
          WhatsApp
          <span className="text-[30px] leading-[38px] font-extrabold whitespace-nowrap underline decoration-2 underline-offset-[6px] xl:text-[42px] xl:leading-[54px] xl:underline-offset-8">
            {negocio.whatsappVisible}
          </span>
        </EnlaceWhatsApp>
        <p className="mt-[22px] lg:mt-0 lg:whitespace-nowrap">
          {negocio.horario}
          <br />
          {negocio.localidad}, {negocio.estado}
          <br />
          {negocio.pago}
        </p>
      </div>
    </footer>
  );
}
