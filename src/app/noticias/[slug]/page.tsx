// Cada notícia é montada na primeira visita e guardada pronta (refeita a cada 1 hora)
export const revalidate = 3600;

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, MessageCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AberturaPagina } from "@/components/AberturaPagina";
import { WHATSAPP_URL } from "@/lib/contato";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return [];
}

function dataLonga(d: Date) {
  return new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await prisma.noticia.findUnique({ where: { slug }, select: { titulo: true, resumo: true, url_origem: true } });
  if (!noticia) return { title: "Notícia não encontrada" };
  return {
    title: noticia.titulo,
    description: noticia.resumo ?? undefined,
    // A notícia é reproduzida de outra fonte: o Google deve dar o crédito à página original
    alternates: { canonical: noticia.url_origem || `/noticias/${slug}` },
    openGraph: { type: "article", url: `/noticias/${slug}`, title: noticia.titulo, description: noticia.resumo ?? undefined },
  };
}

export default async function NoticiaInterna({ params }: Props) {
  const { slug } = await params;
  const noticia = await prisma.noticia.findUnique({ where: { slug } });

  if (!noticia) {
    notFound();
  }

  const outras = await prisma.noticia.findMany({
    where: { NOT: { id: noticia.id } },
    orderBy: { data_publicacao: "desc" },
    take: 3,
    select: { id: true, slug: true, titulo: true, fonte: true, data_publicacao: true },
  });

  return (
    <div className="flex flex-col flex-1">
      <Header />

      <main className="flex-1">
        <AberturaPagina
          trilha={[{ href: "/", rotulo: "Início" }, { href: "/#conteudos", rotulo: "Conteúdos" }, { rotulo: noticia.titulo }]}
          titulo={noticia.titulo}
        >
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm surgir" style={{ animationDelay: "300ms" }}>
            <span className="rounded-full bg-ouro-500 text-verde-950 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em]">{noticia.fonte}</span>
            <span className="inline-flex items-center gap-2 text-white/60">
              <Calendar className="w-4 h-4" /> {dataLonga(noticia.data_publicacao)}
            </span>
          </div>
        </AberturaPagina>

        <section className="px-6 md:px-10 py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_340px] gap-14 lg:gap-20">
            <article className="min-w-0 max-w-3xl">
              {noticia.resumo && (
                <p className="font-serif text-2xl leading-relaxed text-verde-900 pb-10 mb-10 border-b border-verde-900/10">
                  {noticia.resumo}
                </p>
              )}

              <div className="conteudo-artigo" dangerouslySetInnerHTML={{ __html: noticia.conteudo }} />

              <div className="mt-16 pt-8 border-t border-verde-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <Link href="/#conteudos" className="inline-flex items-center gap-2 font-bold text-verde-800 hover:text-ouro-600 transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Voltar para as notícias
                </Link>
                {noticia.url_origem && (
                  <a
                    href={noticia.url_origem}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-papel hover:bg-verde-50 px-6 py-3 text-sm font-bold text-verde-900 transition-colors"
                  >
                    Ver no {noticia.fonte} <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 self-start">
              <div className="relative isolate overflow-hidden rounded-3xl bg-verde-900 text-white p-8">
                <div className="absolute inset-0 fundo-grade" aria-hidden />
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-30" aria-hidden />
                <MessageCircle className="relative w-8 h-8 text-ouro-400" />
                <p className="relative mt-5 font-serif text-2xl leading-snug">Ficou com dúvida sobre como isso afeta sua empresa?</p>
                <p className="relative mt-3 text-sm text-white/60">Nossos especialistas explicam em linguagem simples.</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-ouro-500 hover:bg-ouro-400 text-verde-950 px-6 py-3 text-sm font-bold transition-colors"
                >
                  Falar com especialista <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {outras.length > 0 && (
                <div className="rounded-3xl bg-papel p-8">
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-600">Leia também</h2>
                  <ul className="mt-5 divide-y divide-verde-900/10">
                    {outras.map((n) => (
                      <li key={n.id}>
                        <Link href={`/noticias/${n.slug}`} className="group block py-4">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">{n.fonte}</p>
                          <p className="mt-1 font-serif text-lg leading-snug text-verde-900 group-hover:text-ouro-600 transition-colors line-clamp-3">{n.titulo}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
