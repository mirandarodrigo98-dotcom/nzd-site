// A página fica pronta no servidor e só é refeita quando os dados mudam:
// na atualização do dia 2 de cada mês ou quando algo é alterado no painel.

import type { Metadata } from "next";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  Cpu,
  GraduationCap,
  Microscope,
  Quote,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { AREA_CLIENTE_URL, CONTATO, REDES, SITE_URL, WHATSAPP_URL } from "@/lib/contato";
import { IconeServico } from "@/components/IconeServico";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PainelIlustrativo } from "@/components/PainelIlustrativo";
import { ContagemReforma } from "@/components/ContagemReforma";
import { Revelar } from "@/components/Revelar";
import { Etiqueta, TituloSecao } from "@/components/TituloSecao";
import { FaixaDourada } from "@/components/AberturaPagina";
import { ValorAnimado } from "@/components/ValorAnimado";
import { buscarIndicadores } from "@/lib/indicadores";
import { enderecoLogo } from "@/lib/clientes";
import { CarrosselDepoimentos } from "@/components/CarrosselDepoimentos";
import { FaixaClientes } from "@/components/FaixaClientes";

const SEGMENTOS = [
  "MEI",
  "Micro e pequenas empresas",
  "Médias e grandes corporações",
  "Profissionais da saúde",
  "Igrejas",
  "Clubes e associações",
  "Terceiro setor",
  "Comércio e indústria",
  "Prestadores de serviço",
];

const PILARES = [
  {
    Icone: Compass,
    titulo: "Perfil consultivo",
    texto: "Desde a criação, vamos além das obrigações: traduzimos números em decisões para o seu negócio.",
  },
  {
    Icone: Cpu,
    titulo: "Tecnologia de ponta",
    texto: "Infraestrutura física e tecnológica que impressiona quem nos visita, a serviço de resultados precisos.",
  },
  {
    Icone: Microscope,
    titulo: "Rigor técnico",
    texto: "Somos extremamente criteriosos — um verdadeiro desafio diante da complexidade da legislação brasileira.",
  },
  {
    Icone: GraduationCap,
    titulo: "Equipe em evolução",
    texto: "Investimos no crescimento técnico e humano dos colaboradores, com formação interna e externa.",
  },
];

const ETAPAS = [
  { titulo: "Diagnóstico", texto: "Entendemos a fundo a realidade, o regime tributário e os objetivos da sua empresa." },
  { titulo: "Planejamento", texto: "Desenhamos a estrutura contábil, fiscal e trabalhista mais segura e eficiente." },
  { titulo: "Execução", texto: "Cuidamos das rotinas e obrigações com tecnologia, prazos rigorosos e transparência." },
  { titulo: "Acompanhamento", texto: "Relatórios claros e conversas periódicas para orientar cada decisão importante." },
];

const LINHA_REFORMA = [
  { ano: "2026", titulo: "Ano de teste", texto: "CBS (0,9%) e IBS (0,1%) passam a ser destacados nas notas fiscais, em caráter de teste." },
  { ano: "2027", titulo: "A CBS entra em vigor", texto: "PIS e Cofins são extintos, o IPI é zerado na maior parte dos produtos e começa o Imposto Seletivo.", destaque: true },
  { ano: "2029–32", titulo: "Transição gradual", texto: "ICMS e ISS diminuem ano a ano enquanto o IBS aumenta na mesma proporção." },
  { ano: "2033", titulo: "Novo sistema pleno", texto: "ICMS e ISS deixam de existir. O IVA dual (CBS + IBS) passa a valer integralmente." },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// "Cartão de visitas" para o Google (dados estruturados da empresa)
const DADOS_EMPRESA = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${SITE_URL}/#empresa`,
  name: "NZD Contabilidade",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image`,
  description: "Contabilidade consultiva em Volta Redonda/RJ, com atendimento em todo o Brasil.",
  telephone: "+55-24-3026-5648",
  email: CONTATO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Soldado Francisco Alves Rocha, 123 - Santo Agostinho",
    addressLocality: "Volta Redonda",
    addressRegion: "RJ",
    postalCode: "27211-160",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -22.565355, longitude: -44.083243 },
  areaServed: { "@type": "Country", name: "Brasil" },
  founder: { "@type": "Person", name: "Rodrigo Pereira de Miranda", jobTitle: "Diretor e Fundador" },
  sameAs: [REDES.instagram, REDES.linkedin, REDES.youtube],
};

function dataCurta(d: Date) {
  return new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo" });
}

export default async function Home() {
  // Puxa as últimas notícias e os serviços cadastrados no banco de dados
  const [ultimasNoticias, servicos, indicadores, clientesAtivos] = await Promise.all([
    prisma.noticia.findMany({ orderBy: { data_publicacao: 'desc' }, take: 4 }),
    prisma.servico.findMany({ where: { ativo: true }, orderBy: { ordem: 'asc' }, take: 8 }),
    buscarIndicadores(),
    prisma.cliente.findMany({
      where: { ativo: true },
      orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
      select: { id: true, nome: true, logo_versao: true, mensagem: true, autor: true, cargo: true },
    }),
  ]);
  const clientes = clientesAtivos.map(({ logo_versao, ...c }) => ({ ...c, logo: enderecoLogo(c.id, logo_versao) }));
  const depoimentos = clientes.flatMap((c) => (c.mensagem ? [{ ...c, mensagem: c.mensagem }] : []));
  const [destaque, ...demaisNoticias] = ultimasNoticias;

  return (
    <div className="flex flex-col flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS_EMPRESA).replace(/</g, "\\u003c") }}
      />
      <Header />

      <main className="flex-1">
        {/* ============ 1. Abertura ============ */}
        <section className="relative isolate overflow-hidden bg-verde-900 text-white granulado">
          <div className="absolute inset-0 fundo-grade" aria-hidden />
          <div className="absolute -top-48 right-[-10%] w-[44rem] h-[44rem] rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-20" aria-hidden />
          <div className="absolute bottom-[-30%] left-[-15%] w-[50rem] h-[50rem] rounded-full bg-[radial-gradient(closest-side,var(--color-verde-600),transparent)] opacity-50" aria-hidden />
          <FaixaDourada />

          <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-36 lg:pt-48 pb-20 lg:pb-28 grid lg:grid-cols-[1.1fr_1fr] gap-16 lg:gap-10 items-center">
            <div>
              <div className="surgir">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.07] ring-1 ring-white/15 pl-1.5 pr-4 py-1.5 text-xs font-semibold text-white/80">
                  <span className="rounded-full bg-ouro-500 text-verde-950 px-2.5 py-0.5 font-bold">2027</span>
                  A Reforma Tributária começa de verdade
                </span>
              </div>
              <h1
                className="mt-8 font-serif text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem] tracking-tight text-balance surgir"
                style={{ animationDelay: "100ms" }}
              >
                Contabilidade consultiva para quem pensa <em className="italic texto-ouro pr-1">grande.</em>
              </h1>
              <p
                className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed max-w-xl text-pretty surgir"
                style={{ animationDelay: "200ms" }}
              >
                Somos a extensão da sua empresa. Transformamos dados contábeis em estratégias claras e seguras para o seu crescimento contínuo.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3 surgir" style={{ animationDelay: "300ms" }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 bg-ouro-500 hover:bg-ouro-400 text-verde-950 pl-7 pr-2 py-2 rounded-full font-bold transition-colors shadow-[0_15px_40px_-10px_rgba(203,142,58,0.6)]"
                >
                  Fale com um especialista
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-verde-950 text-ouro-300 group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
                <Link
                  href="/#solucoes"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-bold ring-1 ring-white/25 hover:bg-white/10 transition-colors"
                >
                  Conheça as soluções
                </Link>
              </div>

              {indicadores ? (
                /* Totais do Questor, atualizados todo mês pelo Vision */
                <div className="mt-14 border-t border-white/10 pt-8 surgir" style={{ animationDelay: "400ms" }}>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-white/10 max-w-2xl">
                    {[
                      { rotulo: "Faturamento processado", valor: indicadores.faturamento_total },
                      { rotulo: "Folha de pagamento", valor: indicadores.folha_total },
                      { rotulo: "Tributos apurados", valor: indicadores.tributos_total },
                    ].map((item, i) => (
                      <div key={item.rotulo} className={i === 0 ? "sm:pr-6" : i === 1 ? "sm:px-6" : "sm:pl-6"}>
                        <dt className="text-xs text-white/50 leading-snug">{item.rotulo}</dt>
                        <dd className="mt-1 font-serif text-3xl lg:text-[2rem] text-white">
                          <ValorAnimado valor={item.valor} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : (
                <dl className="mt-14 grid grid-cols-3 max-w-lg divide-x divide-white/10 border-t border-white/10 pt-8 surgir" style={{ animationDelay: "400ms" }}>
                  <div className="pr-4">
                    <dt className="text-xs text-white/50 leading-snug">Áreas de atuação</dt>
                    <dd className="mt-1 font-serif text-3xl text-white">{servicos.length > 0 ? servicos.length : 8}</dd>
                  </div>
                  <div className="px-4">
                    <dt className="text-xs text-white/50 leading-snug">Estados com atuação pericial</dt>
                    <dd className="mt-1 font-serif text-3xl text-white">4</dd>
                  </div>
                  <div className="pl-4">
                    <dt className="text-xs text-white/50 leading-snug">Atendimento</dt>
                    <dd className="mt-1 font-serif text-3xl text-white">Brasil</dd>
                  </div>
                </dl>
              )}
            </div>

            <div className="surgir" style={{ animationDelay: "250ms" }}>
              <PainelIlustrativo />
            </div>
          </div>

          {/* Faixa de segmentos rolando */}
          <div className="relative border-t border-white/10 bg-verde-950/50 py-5 overflow-hidden">
            <div className="flex w-max faixa-rolando">
              {[0, 1].map((copia) => (
                <ul key={copia} className="flex shrink-0 items-center" aria-hidden={copia === 1}>
                  {SEGMENTOS.map((s) => (
                    <li key={s} className="flex items-center gap-8 px-8 text-sm font-semibold uppercase tracking-[0.16em] text-white/55 whitespace-nowrap">
                      {s}
                      <span className="w-1.5 h-1.5 rotate-45 bg-ouro-500" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 2. Sobre ============ */}
        <section id="quem-somos" className="relative py-24 lg:py-32 px-6 md:px-10 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.05fr] gap-16 lg:gap-24 items-center">
            <Revelar>
              <TituloSecao
                etiqueta="Sobre a NZD"
                titulo={<>Muito mais que números. <span className="italic text-ouro-600">Uma parceria</span> para o seu crescimento.</>}
                texto="A NZD Contabilidade tem um perfil consultivo desde sua criação. Atendemos empresas de todos os tamanhos e de diversas regiões do Brasil, com rigor técnico e proximidade."
              />
              <figure className="mt-10 relative rounded-2xl bg-papel p-8 pl-16">
                <Quote className="absolute left-6 top-8 w-6 h-6 text-ouro-500" />
                <blockquote className="font-serif text-xl leading-relaxed text-verde-900 italic">
                  “A função moderna e verdadeira do profissional da contabilidade é, pois, a de um consultor sobre assuntos da riqueza das empresas.”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold text-verde-700">— Antônio Lopes de Sá</figcaption>
              </figure>
              <Link href="/quem-somos" className="group mt-10 inline-flex items-center gap-3 font-bold text-verde-800">
                Conheça nossa história e nosso diretor
                <span className="grid place-items-center w-9 h-9 rounded-full ring-1 ring-verde-800/20 group-hover:bg-verde-800 group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </Revelar>

            <div className="grid sm:grid-cols-2 gap-5">
              {PILARES.map(({ Icone, titulo, texto }, i) => (
                <Revelar key={titulo} atraso={i * 90} className={`h-full ${i % 2 === 1 ? "sm:translate-y-10" : ""}`}>
                  <div className={`group h-full rounded-3xl p-8 transition-all duration-500 ${i === 0 ? "bg-verde-800 text-white" : "bg-papel hover:bg-verde-800 hover:text-white"}`}>
                    <span className={`grid place-items-center w-12 h-12 rounded-2xl transition-colors ${i === 0 ? "bg-ouro-500 text-verde-950" : "bg-white text-verde-700 group-hover:bg-ouro-500 group-hover:text-verde-950"}`}>
                      <Icone className="w-6 h-6" />
                    </span>
                    <h3 className="mt-8 font-serif text-2xl">{titulo}</h3>
                    <p className={`mt-3 text-sm leading-relaxed transition-colors ${i === 0 ? "text-white/70" : "text-slate-600 group-hover:text-white/70"}`}>{texto}</p>
                  </div>
                </Revelar>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 3. Soluções ============ */}
        <section id="solucoes" className="relative py-24 lg:py-32 px-6 md:px-10 bg-papel overflow-hidden">
          <div className="absolute inset-0 fundo-grade-escura" aria-hidden />
          <div className="relative max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <Revelar>
                <TituloSecao
                  etiqueta="Nossas soluções"
                  titulo={<>Tudo o que sua empresa precisa, <span className="italic text-ouro-600">em um só lugar.</span></>}
                />
              </Revelar>
              <Revelar atraso={100} className="lg:max-w-sm">
                <p className="text-slate-600 leading-relaxed">
                  Atendemos desde MEI, micro e pequenas empresas até grandes corporações, igrejas, clubes e instituições sem fins lucrativos.
                </p>
              </Revelar>
            </div>

            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-verde-900/10 rounded-3xl overflow-hidden ring-1 ring-verde-900/10">
              {servicos.length > 0 ? (
                servicos.map((servico, i) => (
                  <div key={servico.id} className="group relative bg-white p-8 lg:p-9 flex flex-col min-h-[300px] overflow-hidden transition-colors duration-500 hover:bg-verde-800">
                    <span className="absolute -right-3 -top-6 font-serif text-[7rem] leading-none text-verde-900/[0.04] group-hover:text-white/[0.06] transition-colors select-none" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative grid place-items-center w-14 h-14 rounded-2xl bg-verde-50 group-hover:bg-white/10 transition-colors">
                      <IconeServico nome={servico.icone} className="w-7 h-7 text-verde-700 group-hover:text-ouro-300 transition-colors" />
                    </span>
                    <h3 className="relative mt-8 font-serif text-2xl text-verde-900 group-hover:text-white transition-colors">{servico.titulo}</h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-slate-600 group-hover:text-white/70 transition-colors flex-1">{servico.descricao}</p>
                    <span className="relative mt-6 h-px w-10 bg-ouro-500 group-hover:w-full transition-all duration-700" />
                  </div>
                ))
              ) : (
                <div className="col-span-full bg-white text-center py-16 text-slate-500">Nenhum serviço cadastrado.</div>
              )}
            </div>
          </div>
        </section>

        {/* ============ 4. Reforma Tributária ============ */}
        <section id="reforma" className="relative isolate py-24 lg:py-32 px-6 md:px-10 bg-verde-950 text-white overflow-hidden granulado">
          <div className="absolute inset-0 fundo-grade" aria-hidden />
          <div className="absolute top-1/3 -right-40 w-[40rem] h-[40rem] rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-10" aria-hidden />

          <div className="relative max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 items-end">
              <Revelar>
                <TituloSecao
                  escuro
                  etiqueta="Reforma Tributária"
                  titulo={<>Você está preparado para a <span className="italic texto-ouro">maior mudança tributária</span> em décadas?</>}
                  texto="A reforma já está valendo e, a partir de 2027, tudo começa a mudar. Revisamos preços, contratos, créditos e o regime da sua empresa para atravessar a transição com segurança."
                />
              </Revelar>
              <Revelar atraso={120}>
                <ContagemReforma />
              </Revelar>
            </div>

            {/* Linha do tempo */}
            <ol className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {LINHA_REFORMA.map((etapa, i) => (
                <li key={etapa.ano}>
                  <Revelar atraso={i * 100} className="h-full">
                    <div
                      className={`relative h-full rounded-3xl p-7 ring-1 transition-colors ${
                        etapa.destaque
                          ? "bg-gradient-to-b from-ouro-500 to-ouro-600 text-verde-950 ring-ouro-400 shadow-[0_30px_60px_-20px_rgba(203,142,58,0.5)]"
                          : "bg-white/[0.04] ring-white/10 hover:bg-white/[0.07]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-serif text-4xl ${etapa.destaque ? "text-verde-950" : "text-ouro-300"}`}>{etapa.ano}</span>
                        {etapa.destaque && (
                          <span className="rounded-full bg-verde-950 text-ouro-300 text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1">Próximo marco</span>
                        )}
                      </div>
                      <h3 className={`mt-6 text-lg font-bold ${etapa.destaque ? "" : "text-white"}`}>{etapa.titulo}</h3>
                      <p className={`mt-2 text-sm leading-relaxed ${etapa.destaque ? "text-verde-950/80" : "text-white/60"}`}>{etapa.texto}</p>
                    </div>
                  </Revelar>
                </li>
              ))}
            </ol>

            <Revelar className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/10 pt-10">
              <p className="text-white/70 max-w-xl">
                Quer saber como a reforma afeta o seu negócio? Fazemos um diagnóstico personalizado da sua empresa.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 inline-flex items-center gap-3 bg-white text-verde-900 pl-7 pr-2 py-2 rounded-full font-bold hover:bg-ouro-300 transition-colors"
              >
                Quero meu diagnóstico
                <span className="grid place-items-center w-10 h-10 rounded-full bg-verde-900 text-ouro-300 group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </Revelar>
          </div>
        </section>

        {/* ============ 5. Como trabalhamos ============ */}
        <section className="py-24 lg:py-32 px-6 md:px-10 bg-white">
          <div className="max-w-7xl mx-auto">
            <Revelar>
              <TituloSecao
                centralizado
                etiqueta="Como trabalhamos"
                titulo={<>Um método claro, do primeiro café <span className="italic text-ouro-600">ao resultado.</span></>}
              />
            </Revelar>

            <div className="relative mt-20">
            <div className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-ouro-500/0 via-ouro-500/60 to-ouro-500/0" aria-hidden />
            <ol className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {ETAPAS.map((etapa, i) => (
                <li key={etapa.titulo}>
                  <Revelar atraso={i * 110} className="text-center flex flex-col items-center">
                    <span className="relative grid place-items-center w-14 h-14 rounded-full bg-verde-800 text-ouro-300 font-serif text-xl ring-8 ring-white shadow-lg">
                      {i + 1}
                    </span>
                    <h3 className="mt-7 font-serif text-2xl text-verde-900">{etapa.titulo}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-[16rem]">{etapa.texto}</p>
                  </Revelar>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </section>

        {/* ============ 6. Clientes (cadastrados no painel; sem cadastro, não aparece) ============ */}
        {depoimentos.length > 0 && (
          <section id="clientes" className="py-24 lg:py-32 px-6 md:px-10 bg-papel overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-20 items-center">
              <Revelar>
                <TituloSecao
                  etiqueta="Nossos clientes"
                  titulo={<>Quem confia na NZD <span className="italic text-ouro-600">conta a experiência.</span></>}
                  texto="A palavra das empresas que têm a nossa equipe ao lado no dia a dia."
                />
              </Revelar>
              <Revelar atraso={120} className="min-w-0">
                <CarrosselDepoimentos depoimentos={depoimentos} />
              </Revelar>
            </div>
          </section>
        )}
        {clientes.length > 0 && <FaixaClientes clientes={clientes} />}

        {/* ============ 7. Notícias ============ */}
        <section id="conteudos" className="py-24 lg:py-32 px-6 md:px-10 bg-papel">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <Revelar>
                <TituloSecao
                  etiqueta="Fique por dentro"
                  titulo={<>Notícias que <span className="italic text-ouro-600">impactam</span> o seu negócio.</>}
                  texto="As últimas novidades da Receita Federal, da legislação trabalhista e do mercado empresarial."
                />
              </Revelar>
            </div>

            {destaque ? (
              <div className="mt-14 grid lg:grid-cols-[1.25fr_1fr] gap-6">
                <Revelar>
                  <Link
                    href={`/noticias/${destaque.slug}`}
                    className="group relative isolate flex flex-col justify-end h-full min-h-[420px] rounded-3xl overflow-hidden bg-verde-800 text-white p-8 md:p-10"
                  >
                    <div className="absolute inset-0 fundo-grade" aria-hidden />
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-25 group-hover:opacity-40 transition-colors duration-700" aria-hidden />
                    <span className="absolute top-8 left-8 md:top-10 md:left-10 inline-flex items-center gap-2 rounded-full bg-ouro-500 text-verde-950 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
                      Destaque
                    </span>
                    <div className="relative">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ouro-300">
                        {destaque.fonte} · {dataCurta(destaque.data_publicacao)}
                      </p>
                      <h3 className="mt-4 font-serif text-3xl md:text-4xl leading-tight text-balance line-clamp-4">{destaque.titulo}</h3>
                      {destaque.resumo && <p className="mt-4 text-white/65 leading-relaxed line-clamp-3">{destaque.resumo}</p>}
                      <span className="mt-8 inline-flex items-center gap-2 font-bold text-white group-hover:text-ouro-300 transition-colors">
                        Ler notícia completa <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </Revelar>

                <ul className="flex flex-col gap-4">
                  {demaisNoticias.map((noticia, i) => (
                    <li key={noticia.id} className="flex-1">
                      <Revelar atraso={(i + 1) * 90} className="h-full">
                        <Link
                          href={`/noticias/${noticia.slug}`}
                          className="group flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-verde-900/5 hover:ring-ouro-500/40 hover:shadow-[0_20px_50px_-20px_rgba(0,50,35,0.25)] transition-all"
                        >
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ouro-600">
                            {noticia.fonte} <span className="text-slate-400 font-semibold">· {dataCurta(noticia.data_publicacao)}</span>
                          </p>
                          <h3 className="mt-3 font-serif text-xl leading-snug text-verde-900 group-hover:text-verde-700 line-clamp-2">{noticia.titulo}</h3>
                          <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-bold text-verde-700">
                            Ler mais <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </Link>
                      </Revelar>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="mt-14 rounded-3xl bg-white p-16 text-center text-slate-500">Nenhuma notícia publicada ainda.</div>
            )}
          </div>
        </section>

        {/* ============ 8. Área do cliente ============ */}
        <section className="px-6 md:px-10 bg-papel pb-4">
          <Revelar className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-3xl bg-white ring-1 ring-verde-900/5 p-8 md:px-12">
              <div className="flex items-center gap-5">
                <span className="grid place-items-center w-14 h-14 shrink-0 rounded-2xl bg-verde-50 text-verde-700">
                  <BadgeCheck className="w-7 h-7" />
                </span>
                <div>
                  <Etiqueta>Já é cliente?</Etiqueta>
                  <p className="mt-2 text-lg font-semibold text-verde-900">Acesse guias, documentos e relatórios na Área do Cliente.</p>
                </div>
              </div>
              <a
                href={AREA_CLIENTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-verde-800 hover:bg-verde-900 text-white px-7 py-4 font-bold transition-colors"
              >
                Entrar na Área do Cliente <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Revelar>
        </section>
      </main>

      <Footer fundoTopo="bg-papel" />
    </div>
  );
}
