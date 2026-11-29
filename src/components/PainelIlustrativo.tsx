import { CheckCircle2, FileCheck2, ShieldCheck, TrendingUp } from "lucide-react";

const BARRAS = [38, 52, 45, 63, 58, 72, 68, 84, 79, 92];

// Ilustração do topo: um "painel gerencial" decorativo montado só com código (sem foto)
export function PainelIlustrativo() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto aspect-[1/1.72] sm:aspect-[1/1.12]" aria-hidden>
      {/* brilho atrás */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,var(--color-ouro-500),transparent)] opacity-25" />

      {/* Cartão principal */}
      <div className="absolute inset-x-[4%] top-[2%] rounded-3xl bg-verde-800/80 ring-1 ring-white/15 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] p-6 md:p-7 flutuar">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Relatório gerencial</p>
            <p className="mt-1 font-serif text-xl text-white">Fechamento mensal</p>
          </div>
          <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" /> Em dia
          </span>
        </div>

        {/* gráfico */}
        <div className="relative mt-7 h-40">
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((l) => (
              <div key={l} className="border-t border-dashed border-white/10" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-end gap-2 md:gap-2.5 px-1">
            {BARRAS.map((h, i) => (
              <div
                key={i}
                className={`barra-grafico flex-1 rounded-t-md ${i === BARRAS.length - 1 ? "bg-gradient-to-t from-ouro-600 to-ouro-300" : "bg-gradient-to-t from-white/10 to-white/35"}`}
                style={{ height: `${h}%`, animationDelay: `${300 + i * 70}ms` }}
              />
            ))}
          </div>
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 300 160" preserveAspectRatio="none" fill="none">
            <path
              className="linha-grafico"
              d="M5 120 C 40 110, 60 95, 90 98 S 140 70, 170 72 S 230 40, 295 18"
              stroke="#e6c28d"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 text-white">
          {[
            { rotulo: "Fiscal", Icone: FileCheck2 },
            { rotulo: "Folha", Icone: CheckCircle2 },
            { rotulo: "Contábil", Icone: ShieldCheck },
          ].map(({ rotulo, Icone }) => (
            <div key={rotulo} className="rounded-xl bg-white/[0.06] ring-1 ring-white/10 px-3 py-3">
              <Icone className="w-4 h-4 text-ouro-300" />
              <p className="mt-2 text-xs text-white/60">{rotulo}</p>
              <p className="text-sm font-semibold">Concluído</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cartão flutuante: Reforma */}
      <div className="absolute -left-2 md:-left-10 bottom-0 w-[72%] sm:w-[58%] rounded-2xl bg-white p-4 md:p-5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)] flutuar-lento">
        <div className="flex items-start gap-3">
          <span className="grid place-items-center w-10 h-10 shrink-0 rounded-xl bg-verde-700 text-ouro-300">
            <TrendingUp className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ouro-600">Reforma Tributária</p>
            <p className="mt-1 text-sm font-semibold text-verde-900 leading-snug">Sua empresa preparada para a CBS e o IBS</p>
          </div>
        </div>
        <div className="mt-4 h-1.5 rounded-full bg-verde-50 overflow-hidden">
          <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-verde-700 to-ouro-500" />
        </div>
      </div>

      {/* Selo */}
      <div className="absolute right-0 md:-right-4 -top-4 rounded-2xl bg-verde-950/95 ring-1 ring-ouro-400/30 px-4 py-3 shadow-2xl flutuar">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ouro-400">Perfil</p>
        <p className="font-serif text-lg text-white leading-tight">Consultivo</p>
      </div>
    </div>
  );
}
