"use client";

import { useEffect, useRef, useState } from "react";

// 111861974.18 -> { numero: "111,9", unidade: "mi" }
function compacto(valor: number) {
  const partes = new Intl.NumberFormat("pt-BR", {
    notation: "compact",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).formatToParts(valor);
  const unidade = partes.find((p) => p.type === "compact")?.value ?? "";
  const numero = partes
    .filter((p) => ["integer", "group", "decimal", "fraction"].includes(p.type))
    .map((p) => p.value)
    .join("");
  return { numero, unidade };
}

// Mostra "R$ 111,9 mi" e, ao aparecer na tela, conta de zero até o valor
export function ValorAnimado({ valor, duracao = 1800 }: { valor: number; duracao?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [atual, setAtual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let quadro = 0;
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      observador.disconnect();
      const inicio = performance.now();
      const passo = (agora: number) => {
        const t = Math.min(1, (agora - inicio) / duracao);
        const suave = 1 - Math.pow(1 - t, 3);
        setAtual(t < 1 ? valor * suave : valor);
        if (t < 1) quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    });
    observador.observe(el);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [valor, duracao]);

  // A unidade (mi, bi) fica sempre a do valor final, para o número não "pular" de mil para milhão
  const { unidade } = compacto(valor);
  const divisor = unidade === "bi" ? 1e9 : unidade === "mi" ? 1e6 : unidade === "mil" ? 1e3 : 1;
  const numero = (atual / divisor).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <span ref={ref} className="tabular-nums whitespace-nowrap" aria-label={`R$ ${compacto(valor).numero} ${unidade}`}>
      <span className="text-base text-white/50 font-sans font-semibold mr-1 align-top">R$</span>
      {numero}
      <span className="text-lg text-ouro-300 ml-1">{unidade}</span>
    </span>
  );
}
