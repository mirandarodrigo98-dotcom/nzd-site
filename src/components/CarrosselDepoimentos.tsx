"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type Depoimento = {
  id: string;
  nome: string;
  logo: string;
  mensagem: string;
  autor: string | null;
  cargo: string | null;
};

const TEMPO_POR_DEPOIMENTO = 8000;

// Só o cartão (logo + mensagem) troca. Passa sozinho e pausa com o mouse em
// cima ou o teclado dentro; depois que a pessoa navega por conta própria, para.
export function CarrosselDepoimentos({ depoimentos }: { depoimentos: Depoimento[] }) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [manual, setManual] = useState(false);
  const toqueInicial = useRef<{ x: number; y: number } | null>(null);

  const total = depoimentos.length;
  const varios = total > 1;

  useEffect(() => {
    if (!varios || pausado || manual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const relogio = setInterval(() => setAtual((i) => (i + 1) % total), TEMPO_POR_DEPOIMENTO);
    return () => clearInterval(relogio);
  }, [varios, pausado, manual, total]);

  function andar(passo: 1 | -1) {
    setManual(true);
    setAtual((i) => (i + passo + total) % total);
  }

  return (
    <div
      role="group"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de clientes"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      onTouchStart={(e) => {
        toqueInicial.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const inicio = toqueInicial.current;
        toqueInicial.current = null;
        if (!inicio || !varios) return;
        const dx = e.changedTouches[0].clientX - inicio.x;
        const dy = e.changedTouches[0].clientY - inicio.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) andar(dx < 0 ? 1 : -1);
      }}
    >
      {/* Todos ocupam o mesmo espaço: a altura é a do maior e a página não pula */}
      <div className="grid rounded-3xl bg-white ring-1 ring-verde-900/5 shadow-[0_30px_70px_-35px_rgba(0,50,35,0.35)]">
        {depoimentos.map((d, i) => (
          <figure
            key={d.id}
            aria-hidden={i !== atual}
            className={`[grid-area:1/1] min-w-0 flex flex-col items-center justify-center text-center px-7 py-10 md:px-14 md:py-12 transition-[opacity,visibility] duration-700 ${
              i === atual ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          >
            <div className="grid place-items-center h-20">
              <Image
                src={d.logo}
                alt={d.nome}
                width={320}
                height={160}
                unoptimized
                className="max-h-20 w-auto max-w-[15rem] object-contain"
              />
            </div>
            <div className="py-7 flex flex-col items-center max-w-full">
              <Quote className="w-6 h-6 text-ouro-500" aria-hidden />
              <blockquote className="mt-4 max-w-full text-base md:text-lg leading-relaxed text-slate-600 text-pretty break-words whitespace-pre-line">
                {d.mensagem}
              </blockquote>
            </div>
            <figcaption>
              {d.autor && <p className="font-bold text-verde-900">{d.autor}</p>}
              <p className="mt-1 text-sm text-slate-500">{[d.cargo, d.nome].filter(Boolean).join(" · ")}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {varios && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => andar(-1)}
            aria-label="Depoimento anterior"
            className="grid place-items-center w-11 h-11 rounded-full ring-1 ring-verde-800/20 text-verde-800 hover:bg-verde-800 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <p className="min-w-12 text-center text-sm font-semibold text-verde-800 tabular-nums">
            {atual + 1} / {total}
          </p>
          <button
            type="button"
            onClick={() => andar(1)}
            aria-label="Próximo depoimento"
            className="grid place-items-center w-11 h-11 rounded-full ring-1 ring-verde-800/20 text-verde-800 hover:bg-verde-800 hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
