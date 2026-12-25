import { negocio, seo } from "@/content/sitio";
import { urlDelSitio } from "@/lib/url";

/** Datos que Google lee para saber qué es el negocio. Sin calle: solo la localidad. */
export function DatosNegocio() {
  const url = urlDelSitio();
  const datos = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: negocio.nombre,
    description: seo.descripcion,
    url,
    image: `${url}/opengraph-image.jpg`,
    telephone: `+${negocio.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: negocio.localidad,
      addressRegion: negocio.estado,
      addressCountry: "MX",
    },
    areaServed: ["Estado de México", "Ciudad de México"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
