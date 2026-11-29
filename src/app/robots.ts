import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contato";

// Regras para os robôs de busca (Google, Bing...): podem ler o site, menos o painel
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
