import type { ComponentProps } from "react";
import { enlaceWhatsApp } from "@/lib/whatsapp";

type Props = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  pedido?: Parameters<typeof enlaceWhatsApp>[0];
};

/** Único enlace a WhatsApp del sitio: abre el chat en otra pestaña con el mensaje listo. */
export function EnlaceWhatsApp({ pedido, ...resto }: Props) {
  return <a {...resto} href={enlaceWhatsApp(pedido)} target="_blank" rel="noopener noreferrer" />;
}
