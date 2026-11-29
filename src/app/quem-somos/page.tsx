import type { Metadata } from "next";
import { ArrowRight, Award, Briefcase, Compass, Cpu, GraduationCap, HeartHandshake, Microscope, Quote, Scale } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AberturaPagina } from "@/components/AberturaPagina";
import { Revelar } from "@/components/Revelar";
import { Etiqueta, TituloSecao } from "@/components/TituloSecao";
import { WHATSAPP_URL } from "@/lib/contato";

export const metadata: Metadata = {
  title: "Quem Somos",
  description:
    "Conheça a NZD Contabilidade, escritório de perfil consultivo, e a trajetória de seu diretor e fundador, Rodrigo Pereira de Miranda (CRC/RJ 133713).",
  alternates: { canonical: "/quem-somos" },
  openGraph: { url: "/quem-somos", title: "Quem Somos | NZD Contabilidade" },
};

const VALORES = [
  { Icone: Compass, titulo: "Consultoria de verdade", texto: "Perfil consultivo desde a criação: números que viram decisões." },
  { Icone: Microscope, titulo: "Critério em cada detalhe", texto: "Extremamente criteriosos no atendimento, para a melhor experiência possível." },
  { Icone: Cpu, titulo: "Infraestrutura de ponta", texto: "Estrutura física e tecnológica que impressiona quem nos visita." },
  { Icone: HeartHandshake, titulo: "Pessoas em primeiro lugar", texto: "Crescimento técnico e humano dos colaboradores, dentro e fora da empresa." },
];

const TRAJETORIA = [
  { Icone: GraduationCap, titulo: "Formação", texto: "Graduado em Contabilidade, com pós-graduação em Contabilidade Tributária, Controladoria e Finanças." },
  { Icone: Scale, titulo: "Direito Tributário", texto: "Pós-graduado em Direito Tributário e Compliance." },
  { Icone: Award, titulo: "Perícia judicial", texto: "Perito Contábil, Tributário e Financeiro em cortes de SP, RJ, SC e MG." },
  { Icone: Briefcase, titulo: "Multinacional", texto: "Ex-Coordenador Tributário em multinacional americana." },
  { Icone: Cpu, titulo: "Tecnologia", texto: "Experiência em TI com sistemas de gestão integrados à Contabilidade." },
];

export default function QuemSomos() {
  return (
    <div className="flex flex-col flex-1">
      <Header />

      <main className="flex-1">
        <AberturaPagina
          trilha={[{ href: "/", rotulo: "Início" }, { rotulo: "Quem Somos" }]}
          etiqueta="Sobre a NZD"
          titulo={<>Contabilidade feita com <em className="italic texto-ouro pr-1">critério, tecnologia</em> e proximidade.</>}
          texto="Um escritório de perfil consultivo, que atende empresas de todos os tamanhos em diversas regiões do Brasil."
        />

        {/* A empresa */}
        <section className="py-24 lg:py-32 px-6 md:px-10 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-24">
            <Revelar>
              <TituloSecao
                etiqueta="Nossa essência"
                titulo={<>Incansáveis na busca pela <span className="italic text-ouro-600">excelência.</span></>}
              />
              <figure className="mt-12 relative rounded-3xl bg-verde-900 text-white p-10 overflow-hidden">
                <div className="absolute inset-0 fundo-grade" aria-hidden />
                <Quote className="relative w-10 h-10 text-ouro-400" />
                <blockquote className="relative mt-6 font-serif text-2xl leading-snug italic">
                  “A função moderna e verdadeira do profissional da contabilidade é, pois, a de um consultor sobre assuntos da riqueza das empresas.”
                </blockquote>
                <figcaption className="relative mt-6 text-sm font-bold text-ouro-300">— Antônio Lopes de Sá</figcaption>
              </figure>
            </Revelar>

            <Revelar atraso={120} className="space-y-6 text-lg text-slate-600 leading-relaxed lg:pt-16">
              <p className="first-letter:font-serif first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.8] first-letter:text-verde-800">
                A NZD Contabilidade tem um perfil consultivo desde sua criação. Aqueles que visitam a empresa pela
                primeira vez ficam impressionados com sua infraestrutura física e tecnológica, além de poder atender
                empresas de todos os tamanhos de diversas regiões do Brasil, apesar da predominância ser de pequenas e
                médias corporações.
              </p>
              <p>
                Somos incansáveis na busca pela excelência em todas as nossas ações, um verdadeiro desafio diante da
                complexidade da legislação brasileira. Somos extremamente criteriosos no atendimento ao cliente para
                garantir a melhor experiência possível com nossos serviços.
              </p>
              <p>
                Priorizamos o crescimento técnico e humano dos nossos colaboradores, fornecendo-lhes ferramentas para o
                aperfeiçoamento e formação, tanto internamente quanto externamente, além de equipamentos de ponta para
                que possam oferecer o seu melhor desempenho.
              </p>
            </Revelar>
          </div>

          <div className="max-w-7xl mx-auto mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALORES.map(({ Icone, titulo, texto }, i) => (
              <Revelar key={titulo} atraso={i * 90} className="h-full">
                <div className="h-full rounded-3xl bg-papel p-8 hover:-translate-y-1 transition-transform duration-500">
                  <Icone className="w-7 h-7 text-ouro-600" />
                  <h3 className="mt-6 font-serif text-xl text-verde-900">{titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{texto}</p>
                </div>
              </Revelar>
            ))}
          </div>
        </section>

        {/* O diretor */}
        <section id="diretor" className="relative py-24 lg:py-32 px-6 md:px-10 bg-papel overflow-hidden">
          <div className="absolute inset-0 fundo-grade-escura" aria-hidden />
          <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[400px_1fr] gap-14 lg:gap-20 items-start">
            {/* Cartão do diretor — troque o monograma por uma foto quando houver */}
            <Revelar className="lg:sticky lg:top-28">
              <div className="relative">
                <div className="absolute -inset-3 rounded-[2.25rem] border border-ouro-500/40 translate-x-3 translate-y-3" aria-hidden />
                <div className="relative isolate aspect-[4/5] rounded-[2rem] overflow-hidden bg-verde-800 text-white granulado">
                  <div className="absolute inset-0 fundo-grade" aria-hidden />
                  <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-30" aria-hidden />
                  <span className="absolute inset-0 grid place-items-center font-serif text-[9rem] leading-none text-white/10 select-none" aria-hidden>RM</span>
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-verde-950/90 to-transparent">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-300">Diretor e Fundador</p>
                    <p className="mt-2 font-serif text-3xl leading-tight">Rodrigo Pereira de Miranda</p>
                    <p className="mt-2 text-sm text-white/60">CRC/RJ 133713</p>
                  </div>
                </div>
              </div>
            </Revelar>

            <div>
              <Revelar>
                <TituloSecao
                  etiqueta="Liderança"
                  titulo={<>A trajetória do <span className="italic text-ouro-600">nosso diretor.</span></>}
                />
              </Revelar>

              <ol className="mt-12 relative border-l border-verde-900/15 ml-5 space-y-8">
                {TRAJETORIA.map(({ Icone, titulo, texto }, i) => (
                  <li key={titulo} className="pl-10 relative">
                    <Revelar atraso={i * 80}>
                      <span className="absolute -left-5 top-0 grid place-items-center w-10 h-10 rounded-full bg-white ring-1 ring-verde-900/10 text-verde-700 shadow-sm">
                        <Icone className="w-5 h-5" />
                      </span>
                      <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ouro-600 pt-1">{titulo}</h3>
                      <p className="mt-2 text-lg text-verde-900 leading-snug">{texto}</p>
                    </Revelar>
                  </li>
                ))}
              </ol>

              <Revelar className="mt-14 space-y-6 text-lg text-slate-600 leading-relaxed rounded-3xl bg-white p-8 md:p-10 ring-1 ring-verde-900/5">
                <p>
                  Rodrigo possui graduação em Contabilidade e pós-graduação em Contabilidade Tributária, Controladoria
                  e Finanças, além de Direito Tributário e Compliance. Também desempenha o papel de Perito Contábil,
                  Tributário e Financeiro em cortes judiciais em estados como São Paulo, Rio de Janeiro, Santa Catarina
                  e Minas Gerais. Possui experiência profissional em uma multinacional americana, onde atuou como
                  Coordenador Tributário. Trabalhou por um período significativo no campo da Tecnologia da Informação,
                  focado em sistemas de gestão para automação e integração de dados com a Contabilidade.
                </p>
                <p>
                  Procura incessantemente a excelência em todas as suas atividades, aproveitando ao máximo o que a
                  tecnologia pode oferecer para otimizar o tempo e obter resultados confiáveis e precisos. Sua dedicação
                  à profissão é centrada em sua família, esposa e filhos, com o objetivo de proporcionar a eles uma vida
                  plena de realizações. Jesus Cristo é o ponto central da sua vida, o único Caminho, a Verdade e a Vida.
                </p>
              </Revelar>

              <Revelar className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 bg-verde-800 hover:bg-verde-900 text-white pl-7 pr-2 py-2 rounded-full font-bold transition-colors"
                >
                  Converse com nossa equipe
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-ouro-500 text-verde-950 group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
                <Etiqueta>Atendimento em todo o Brasil</Etiqueta>
              </Revelar>
            </div>
          </div>
        </section>
      </main>

      <Footer fundoTopo="bg-papel" />
    </div>
  );
}
