import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { negocio, seo } from "@/content/sitio";
import { urlDelSitio } from "@/lib/url";
import "./globals.css";

const figtree = localFont({
  src: "../assets/fuentes/figtree.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(urlDelSitio()),
  title: seo.titulo,
  description: seo.descripcion,
  applicationName: negocio.nombre,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: negocio.nombre,
    title: seo.titulo,
    description: seo.descripcion,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0E2C50" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
