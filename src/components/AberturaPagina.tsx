import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Etiqueta } from "@/components/TituloSecao";

// Faixa escura de abertura das páginas internas (Quem Somos, notícias...)
export function AberturaPagina({
  trilha,
  etiqueta,
  titulo,
  texto,
  children,
}: {
  trilha: { href?: string; rotulo: string }[];
  etiqueta?: string;
  titulo: React.ReactNode;
  texto?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-verde-900 text-white granulado">
      <div className="absolute inset-0 fundo-grade" aria-hidden />
      <div className="absolute -top-40 -right-40 w-[38rem] h-[38rem] rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-15" aria-hidden />
      <div className="absolute -bottom-60 -left-40 w-[40rem] h-[40rem] rounded-full bg-[radial-gradient(closest-side,var(--color-verde-600),transparent)] opacity-40" aria-hidden />
      <FaixaDourada />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-36 lg:pt-48 pb-20 lg:pb-28">
        <nav aria-label="Você está em" className="surgir">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/50">
            {trilha.map((passo, i) => (
              <li key={passo.rotulo} className={`items-center gap-1.5 ${i >= 2 && !passo.href ? "hidden sm:inline-flex" : "inline-flex"}`}>
                {i > 0 && <ChevronRight className="w-3.5 h-3.5" />}
                {passo.href ? (
                  <Link href={passo.href} className="hover:text-ouro-300 transition-colors">{passo.rotulo}</Link>
                ) : (
                  <span className="text-white/80 line-clamp-1">{passo.rotulo}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 max-w-4xl">
          {etiqueta && (
            <div className="surgir" style={{ animationDelay: "80ms" }}>
              <Etiqueta escuro>{etiqueta}</Etiqueta>
            </div>
          )}
          <h1
            className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-balance surgir"
            style={{ animationDelay: "160ms" }}
          >
            {titulo}
          </h1>
          {texto && (
            <p className="mt-7 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl text-pretty surgir" style={{ animationDelay: "240ms" }}>
              {texto}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

// Faixa diagonal dourada inspirada no "z" do logotipo
export function FaixaDourada({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={`absolute right-0 top-0 h-full w-[55%] pointer-events-none opacity-[0.22] ${className}`}
      viewBox="0 0 600 600"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id="faixa-ouro" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#cb8e3a" stopOpacity="0" />
          <stop offset="0.5" stopColor="#e6c28d" />
          <stop offset="1" stopColor="#cb8e3a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M120 600 L600 20" stroke="url(#faixa-ouro)" strokeWidth="1.2" />
      <path d="M220 600 L600 140" stroke="url(#faixa-ouro)" strokeWidth="0.8" />
      <path d="M320 600 L600 260" stroke="url(#faixa-ouro)" strokeWidth="60" strokeOpacity="0.25" />
    </svg>
  );
}
