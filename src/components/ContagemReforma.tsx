"use client";

import { useEffect, useState } from "react";

// 1º de janeiro de 2027, 00h no horário de Brasília: a CBS passa a valer e PIS/Cofins deixam de existir
const ALVO = new Date("2027-01-01T00:00:00-03:00").getTime();

function calcular() {
  const resta = Math.max(0, ALVO - Date.now());
  return {
    dias: Math.floor(resta / 86_400_000),
    horas: Math.floor((resta / 3_600_000) % 24),
    minutos: Math.floor((resta / 60_000) % 60),
    segundos: Math.floor((resta / 1000) % 60),
    acabou: resta === 0,
  };
}

export function ContagemReforma() {
  // Começa vazio para o servidor e o navegador mostrarem a mesma coisa; depois atualiza a cada segundo
  const [tempo, setTempo] = useState<ReturnType<typeof calcular> | null>(null);

  useEffect(() => {
    const primeiro = setTimeout(() => setTempo(calcular()), 0);
    const relogio = setInterval(() => setTempo(calcular()), 1000);
    return () => {
      clearTimeout(primeiro);
      clearInterval(relogio);
    };
  }, []);

  if (tempo?.acabou) {
    return (
      <div className="rounded-2xl bg-white/5 ring-1 ring-white/15 p-6">
        <p className="font-serif text-2xl text-white">A CBS já está valendo.</p>
        <p className="mt-2 text-white/60">PIS e Cofins foram extintos. Sua empresa já se adaptou?</p>
      </div>
    );
  }

  const blocos = [
    { valor: tempo?.dias, rotulo: "dias" },
    { valor: tempo?.horas, rotulo: "horas" },
    { valor: tempo?.minutos, rotulo: "min" },
    { valor: tempo?.segundos, rotulo: "seg" },
  ];

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Faltam para 1º de janeiro de 2027</p>
      <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
        {blocos.map((b) => (
          <div key={b.rotulo} className="rounded-2xl bg-white/[0.06] ring-1 ring-white/12 px-2 py-4 text-center">
            <span className="block font-serif text-3xl sm:text-5xl text-white tabular-nums leading-none">
              {b.valor === undefined ? "--" : String(b.valor).padStart(2, "0")}
            </span>
            <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ouro-300">{b.rotulo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
