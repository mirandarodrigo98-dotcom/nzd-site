import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { AREA_CLIENTE_URL, CONTATO, NAVEGACAO, REDES, WHATSAPP_URL } from "@/lib/contato";
import { Etiqueta } from "@/components/TituloSecao";
import { Revelar } from "@/components/Revelar";

const SERVICOS_RODAPE = [
  "Gestão Contábil",
  "Assessoria Fiscal",
  "Departamento Pessoal",
  "Legalização de Empresas",
  "BPO Financeiro",
  "Recuperação Tributária",
];

// fundoTopo: cor do trecho acima do cartão dourado (igual à última seção da página)
export function Footer({ fundoTopo = "bg-white" }: { fundoTopo?: string }) {
  return (
    <footer id="contato" className="mt-auto">
      {/* Chamada final */}
      <section className="relative z-10 px-6 md:px-10 pt-24">
        <div className={`absolute inset-x-0 top-0 bottom-24 -z-10 ${fundoTopo}`} aria-hidden />
        <Revelar>
          <div className="relative isolate overflow-hidden max-w-7xl mx-auto rounded-[2rem] bg-gradient-to-br from-ouro-500 via-ouro-400 to-ouro-300 px-8 py-14 md:px-16 md:py-20 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <svg aria-hidden className="absolute -right-24 -bottom-24 w-[28rem] h-[28rem] text-verde-900/10 pointer-events-none" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="99" stroke="currentColor" />
              <circle cx="100" cy="100" r="70" stroke="currentColor" />
              <circle cx="100" cy="100" r="41" stroke="currentColor" />
            </svg>
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-verde-900/70">Vamos conversar?</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight text-verde-950 text-balance">
                Sua empresa merece uma contabilidade que <em className="italic">pensa à frente.</em>
              </h2>
            </div>
            <div className="relative flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-verde-900 hover:bg-verde-950 text-white pl-7 pr-5 py-4 rounded-full font-bold transition-colors shadow-xl shadow-verde-950/20"
              >
                Fale com um especialista
                <span className="grid place-items-center w-8 h-8 rounded-full bg-ouro-400 text-verde-950 group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href={`tel:+55${CONTATO.telefones[0].replace(/\D/g, "")}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-bold text-verde-950 ring-1 ring-verde-950/25 hover:bg-verde-950/5 transition-colors"
              >
                <Phone className="w-4 h-4" /> {CONTATO.telefones[0]}
              </a>
            </div>
          </div>
        </Revelar>
      </section>

      {/* Rodapé */}
      <div className="relative isolate overflow-hidden bg-verde-950 text-white -mt-24 pt-48 pb-10 px-6 md:px-10 granulado">
        <div className="absolute inset-0 fundo-grade opacity-60" aria-hidden />
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.3fr] gap-12 pb-16 border-b border-white/10">
            <div>
              <Link href="/" className="inline-block">
                <Image src="/logo.png" alt="NZD Contabilidade" width={150} height={97} className="h-14 w-auto brightness-0 invert" />
              </Link>
              <p className="mt-6 text-white/60 text-sm leading-relaxed max-w-xs">
                Contabilidade consultiva focada em resultados, segurança e crescimento para o seu negócio.
              </p>
              <div className="mt-8 flex gap-3">
                <RedeSocial href={REDES.instagram} rotulo="Instagram">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </RedeSocial>
                <RedeSocial href={REDES.linkedin} rotulo="LinkedIn">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </RedeSocial>
                <RedeSocial href={REDES.youtube} rotulo="YouTube">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </RedeSocial>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-400">Navegação</h3>
              <ul className="mt-6 space-y-3 text-sm">
                {NAVEGACAO.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/70 hover:text-white transition-colors">{item.rotulo}</Link>
                  </li>
                ))}
                <li>
                  <a href={AREA_CLIENTE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors">
                    Área do Cliente <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-400">Serviços</h3>
              <ul className="mt-6 space-y-3 text-sm">
                {SERVICOS_RODAPE.map((s) => (
                  <li key={s}>
                    <Link href="/#solucoes" className="text-white/70 hover:text-white transition-colors">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-ouro-400">Contato</h3>
              <ul className="mt-6 space-y-5 text-sm text-white/70">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-ouro-400 shrink-0" />
                  <span>{CONTATO.endereco.linha1}<br />{CONTATO.endereco.linha2}<br />{CONTATO.endereco.cep}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-ouro-400 shrink-0" />
                  <span>
                    {CONTATO.telefones.join(" · ")}
                    <br />
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-white hover:text-ouro-300 transition-colors">
                      WhatsApp: {CONTATO.whatsapp}
                    </a>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 text-ouro-400 shrink-0" />
                  <a href={`mailto:${CONTATO.email}`} className="break-all hover:text-white transition-colors">{CONTATO.email}</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Onde estamos */}
          <div className="py-16 grid lg:grid-cols-[1fr_2fr] gap-10 items-center border-b border-white/10">
            <div>
              <Etiqueta escuro>Onde estamos</Etiqueta>
              <p className="mt-5 font-serif text-3xl leading-tight">Venha tomar um café com a gente em Volta Redonda.</p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-white/60">
                <Clock className="w-4 h-4 text-ouro-400" /> Atendimento presencial e online para todo o Brasil
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.3317056024996!2d-44.08581782500057!3d-22.565355125712173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9ea2d9f78326c5%3A0xc3c9735d1db0e071!2sR.%20Soldado%20Francisco%20Alves%20Rocha%2C%20123%20-%20Santo%20Agostinho%2C%20Volta%20Redonda%20-%20RJ%2C%2027211-160!5e0!3m2!1spt-BR!2sbr!4v1714400000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="300"
                style={{ border: 0, filter: "grayscale(0.35) contrast(1.05)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de localização da NZD Contabilidade"
              />
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>&copy; {new Date().getFullYear()} NZD Contabilidade. Todos os direitos reservados.</p>
            <p>Rodrigo Pereira de Miranda · CRC/RJ 133713</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function RedeSocial({ href, rotulo, children }: { href: string; rotulo: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={rotulo}
      title={rotulo}
      className="grid place-items-center w-11 h-11 rounded-full ring-1 ring-white/15 text-white/80 hover:bg-ouro-500 hover:ring-ouro-500 hover:text-verde-950 transition-all"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  );
}
