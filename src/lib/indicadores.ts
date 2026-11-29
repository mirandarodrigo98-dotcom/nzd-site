import { prisma } from "@/lib/prisma";

// Totais processados pela NZD, calculados todo mês pelo Vision a partir do Questor.
const ENDERECO = "https://vision.nzdcontabilidade.com.br/api/publico/indicadores";
const CHAVE_RESERVA = "indicadores_questor"; // números guardados na tabela configuracoes_site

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

// Busca os números no Vision e guarda no banco. Roda só no dia 2 de cada mês,
// às 5h (agendamento em vercel.json), ou pelo botão "Sincronizar" do painel.
export async function atualizarIndicadores(): Promise<{ ok: boolean; mensagem: string }> {
  try {
    const resposta = await fetch(ENDERECO, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    if (!resposta.ok) return { ok: false, mensagem: `Vision respondeu ${resposta.status}` };
    const dados: unknown = await resposta.json();
    if (!valido(dados)) return { ok: false, mensagem: "Vision enviou dados num formato inesperado" };
    await guardar(dados);
    return { ok: true, mensagem: `números do Vision atualizados até ${mesAno(dados.competencia_referencia)}` };
  } catch {
    return { ok: false, mensagem: "não foi possível falar com o Vision" };
  }
}

// O site lê só o que está guardado no banco: nenhuma visita chama o Vision.
// Se nunca houve dado, devolve null (e a página mostra os indicadores antigos).
export async function buscarIndicadores(): Promise<Indicadores | null> {
  try {
    const salvo = await prisma.configuracaoSite.findUnique({ where: { chave: CHAVE_RESERVA } });
    const dados: unknown = salvo ? JSON.parse(salvo.valor) : null;
    return valido(dados) ? dados : null;
  } catch {
    return null;
  }
}

async function guardar(dados: Indicadores) {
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
}

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

// "2026-10" -> "out/2026"
export function mesAno(competencia: string) {
  const [ano, mes] = competencia.split("-");
  return `${MESES[Number(mes) - 1]}/${ano}`;
}
