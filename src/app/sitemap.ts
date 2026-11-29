import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contato";

// Mapa do site entregue ao Google. As notícias ficam de fora porque são
// reproduzidas de outras fontes (o crédito vai para a página original).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/quem-somos`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
