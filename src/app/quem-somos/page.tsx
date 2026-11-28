import type { Metadata } from "next";
import { Award, Briefcase, Cpu, GraduationCap, Scale, UserRound } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Quem Somos | NZD Contabilidade",
  description:
    "Conheça a NZD Contabilidade, escritório de perfil consultivo, e a trajetória de seu diretor e fundador, Rodrigo Pereira de Miranda (CRC/RJ 133713).",
};

const WHATSAPP_URL =
  "https://wa.me/552430265648?text=Quero%20ser%20cliente.%20Estou%20vindo%20do%20site%20da%20NZD%20Contabilidade";

const destaques = [
  { Icone: GraduationCap, texto: "Graduado em Contabilidade, com pós-graduação em Contabilidade Tributária, Controladoria e Finanças" },
  { Icone: Scale, texto: "Pós-graduado em Direito Tributário e Compliance" },
  { Icone: Award, texto: "Perito Contábil, Tributário e Financeiro em SP, RJ, SC e MG" },
  { Icone: Briefcase, texto: "Ex-Coordenador Tributário em multinacional americana" },
  { Icone: Cpu, texto: "Experiência em TI com sistemas de gestão integrados à Contabilidade" },
];

export default function QuemSomos() {
  return (
    <div className="flex flex-col flex-1">
      <Header />

      <main className="flex-1">
        {/* Abertura */}
        <section className="w-full py-20 px-6 md:px-12 bg-nzd-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <p className="inline-block px-3 py-1 bg-white/10 text-nzd-secondary font-semibold text-sm rounded-full mb-6">
              Sobre a NZD
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Quem somos</h1>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
              Contabilidade consultiva, feita com critério, tecnologia e proximidade.
            </p>
          </div>
        </section>

        {/* A empresa */}
        <section className="w-full py-20 px-6 md:px-12 bg-white">
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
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

            <blockquote className="border-l-4 border-nzd-secondary pl-6 py-2 my-10 italic text-gray-500 text-xl">
              “A função moderna e verdadeira do profissional da contabilidade é, pois, a de um consultor sobre assuntos
              da riqueza das empresas.”
              <span className="block not-italic font-bold text-nzd-primary mt-3 text-base">— Antônio Lopes de Sá</span>
            </blockquote>
          </div>
        </section>

        {/* O diretor */}
        <section id="diretor" className="w-full py-20 px-6 md:px-12 bg-gray-50 border-y border-gray-200/50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-12 items-start">
            <div className="flex flex-col items-center text-center lg:sticky lg:top-28">
              {/* Espaço reservado para a foto do diretor */}
              <div className="w-64 h-64 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                <UserRound className="w-24 h-24 text-nzd-primary/30" />
              </div>
              <h2 className="text-2xl font-bold text-nzd-primary mt-6">Rodrigo Pereira de Miranda</h2>
              <p className="text-nzd-secondary font-semibold mt-1">Diretor e Fundador</p>
              <p className="text-sm text-gray-500 mt-1">CRC/RJ 133713</p>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-nzd-primary mb-8 leading-tight">
                A trajetória do nosso diretor
              </h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {destaques.map(({ Icone, texto }) => (
                  <li key={texto} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <Icone className="w-6 h-6 text-nzd-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 leading-relaxed">{texto}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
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
              </div>
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="w-full py-20 px-6 md:px-12 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-nzd-primary mb-4">Vamos conversar?</h2>
            <p className="text-lg text-gray-600 mb-10">Traga sua empresa para a NZD Contabilidade e fique tranquilo.</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-nzd-secondary hover:bg-nzd-secondary/90 text-white px-8 py-4 rounded-md text-base font-bold transition-all shadow-md hover:shadow-lg"
            >
              Fale com um Especialista
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
