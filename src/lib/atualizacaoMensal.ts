import { descreverResultado, sincronizarNoticias } from "@/lib/sincronizarNoticias";
import { atualizarIndicadores } from "@/lib/indicadores";

// Atualização do mês: notícias + números do Vision.
// Roda sozinha no dia 2 de cada mês às 5h (vercel.json) ou pelo botão do painel.
// Fora disso o site só mostra o que já está guardado — nenhuma visita busca nada lá fora.
export async function atualizacaoMensal() {
  const [noticias, indicadores] = await Promise.all([
    sincronizarNoticias(),
    atualizarIndicadores(),
  ]);
  const mensagem = `${descreverResultado(noticias)} ${
    indicadores.ok ? `Também ${indicadores.mensagem}.` : `Atenção: ${indicadores.mensagem}; os números anteriores continuam no site.`
  }`;
  return { noticias, indicadores, mensagem };
}
