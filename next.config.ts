import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Endereços do site antigo que ainda aparecem no Google
      { source: "/contato", destination: "/#contato", permanent: true },
      { source: "/servicos", destination: "/#solucoes", permanent: true },
      { source: "/sobre", destination: "/quem-somos", permanent: true },
      { source: "/noticias", destination: "/#conteudos", permanent: true },
      {
        // Quem chegar pelo endereço técnico da Vercel vai para o endereço oficial
        // (evita o Google ver o mesmo site em dois endereços). /api fica de fora
        // para não atrapalhar o robô de notícias.
        source: "/:caminho((?!api/).*)",
        has: [{ type: "host", value: "nzd-site.vercel.app" }],
        destination: "https://www.nzdcontabilidade.com.br/:caminho",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
