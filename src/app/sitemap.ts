import type { MetadataRoute } from "next";
import { urlDelSitio } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${urlDelSitio()}/` }];
}
