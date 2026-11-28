import { prisma } from "@/lib/prisma";

// Totais processados pela NZD, calculados todo mês pelo Vision a partir do Questor.
const ENDERECO = "https://vision.nzdcontabilidade.com.br/api/publico/indicadores";
const CHAVE_RESERVA = "indicadores_questor"; // último valor bom, guardado na tabela configuracoes_site

export type Indicadores = {
  tributos_total: number;
  folha_total: number;
  faturamento_total: number;
  desde: string; // AAAA-MM
  competencia_referencia: string; // AAAA-MM
  atualizado_em: string;
};

function valido(d: unknown): d is Indicadores {
  if (!d || typeof d !== "object") return false;
  const x = d as Record<string, unknown>;
  const numeros = [x.tributos_total, x.folha_total, x.faturamento_total];
  return (
    numeros.every((n) => typeof n === "number" && Number.isFinite(n) && n > 0) &&
    typeof x.desde === "string" && /^\d{4}-\d{2}$/.test(x.desde) &&
    typeof x.competencia_referencia === "string" && /^\d{4}-\d{2}$/.test(x.competencia_referencia) &&
    typeof x.atualizado_em === "string"
  );
}

// Busca no Vision (guardando por 1 hora). Se o Vision estiver fora do ar,
// usa o último valor bom salvo no banco. Se nunca houve valor, devolve null.
export async function buscarIndicadores(): Promise<Indicadores | null> {
  try {
    const resposta = await fetch(ENDERECO, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (resposta.ok) {
      const dados: unknown = await resposta.json();
      if (valido(dados)) {
        await guardarReserva(dados);
        return dados;
      }
    }
  } catch {
    // Vision fora do ar ou lento: segue para a reserva
  }

  try {
    const salvo = await prisma.configuracaoSite.findUnique({ where: { chave: CHAVE_RESERVA } });
    const dados: unknown = salvo ? JSON.parse(salvo.valor) : null;
    return valido(dados) ? dados : null;
  } catch {
    return null;
  }
}

// Só grava no banco quando chega uma atualização nova (uma vez por mês, na prática)
async function guardarReserva(dados: Indicadores) {
  try {
    const salvo = await prisma.configuracaoSite.findUnique({ where: { chave: CHAVE_RESERVA } });
    if (salvo && salvo.valor.includes(`"atualizado_em":"${dados.atualizado_em}"`)) return;
    const valor = JSON.stringify({
      tributos_total: dados.tributos_total,
      folha_total: dados.folha_total,
      faturamento_total: dados.faturamento_total,
      desde: dados.desde,
      competencia_referencia: dados.competencia_referencia,
      atualizado_em: dados.atualizado_em,
    });
    await prisma.configuracaoSite.upsert({
      where: { chave: CHAVE_RESERVA },
      create: { chave: CHAVE_RESERVA, valor },
      update: { valor },
    });
  } catch {
    // Falha ao guardar a reserva não pode derrubar a página
  }
}

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

// "2026-10" -> "out/2026"
export function mesAno(competencia: string) {
  const [ano, mes] = competencia.split("-");
  return `${MESES[Number(mes) - 1]}/${ano}`;
}
