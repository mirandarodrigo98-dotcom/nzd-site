import { prisma } from '@/lib/prisma';
import * as cheerio from 'cheerio';

// Quantas notícias novas, no máximo, salvar de cada fonte por execução
const MAX_POR_FONTE = 3;
// Quantos links de cada listagem examinar procurando notícias novas
const MAX_LINKS_EXAMINADOS = 10;
// Notícias mais antigas que isso (pela data de publicação) são excluídas do banco
export const DIAS_RETENCAO = 60;

function dataLimite() {
  return new Date(Date.now() - DIAS_RETENCAO * 24 * 60 * 60 * 1000);
}

type NoticiaRaspada = {
  titulo: string;
  resumo: string;
  conteudo: string;
  url_origem: string;
  fonte: string;
  data_publicacao: Date;
};

type Fonte = {
  nome: string;
  listagem: string;
  // Extrai da página de listagem os links absolutos das notícias, na ordem em que aparecem
  extrairLinks: ($: cheerio.CheerioAPI, base: string) => string[];
  // Extrai título, resumo e parágrafos da página interna da notícia
  extrairNoticia: ($: cheerio.CheerioAPI) => { titulo: string; resumo: string; paragrafos: string[] };
};

// Converte título em slug amigável, mantendo as letras acentuadas (á -> a, ç -> c)
export function slugify(text: string) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // Remove acentos
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove o que não for letra, número, espaço ou -
    .trim()
    .replace(/[\s-]+/g, '-') // Espaços e hífens repetidos viram um único -
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
    .replace(/-+$/, '');
}

// Escapa texto para ser inserido com segurança dentro do HTML salvo no banco
export function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function montarConteudo(paragrafos: string[]) {
  return paragrafos
    .map((p) => `<p class="mb-4 text-gray-700 leading-relaxed">${escapeHtml(p)}</p>`)
    .join('');
}

// Data real de publicação (metatags ou JSON-LD). Se não achar, usa a data atual.
function extrairDataPublicacao($: cheerio.CheerioAPI): Date {
  const candidatos = [
    $('meta[property="article:published_time"]').attr('content'),
    $('meta[itemprop="datePublished"]').attr('content'),
    $('meta[name="datePublished"]').attr('content'),
    $.html().match(/"datePublished"\s*:\s*"([^"]+)"/)?.[1],
  ];
  for (const valor of candidatos) {
    if (!valor) continue;
    const data = new Date(valor);
    if (!isNaN(data.getTime())) return data;
  }
  return new Date();
}

function unicos(links: string[]) {
  return [...new Set(links)];
}

async function baixarHtml(url: string) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NZDSiteBot/1.0)' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
  return cheerio.load(await res.text());
}

const contabeis = (nome: string, listagem: string): Fonte => ({
  nome,
  listagem,
  extrairLinks: ($, base) =>
    unicos(
      $('a[href*="noticias/"]')
        .map((_, el) => $(el).attr('href'))
        .get()
        .filter((h) => /noticias\/\d+\/[^/]+/.test(h))
        // Os links vêm relativos à raiz ("noticias/123/..."), não à página de listagem
        .map((h) => new URL(h.replace(/^\/?/, '/'), new URL(base).origin).toString())
    ),
  extrairNoticia: ($) => ({
    titulo: $('h1').first().text().trim(),
    resumo: $('h2.linha-fina').first().text().trim() || $('.texto p').first().text().trim(),
    paragrafos: $('.texto p').map((_, el) => $(el).text().trim()).get().filter(Boolean),
  }),
});

const receita: Fonte = {
  nome: 'Receita Federal',
  listagem: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias',
  // Qualquer ano (antes estava fixo em 2026): .../noticias/AAAA/mes/titulo
  extrairLinks: ($, base) =>
    unicos(
      $('a[href*="/noticias/"]')
        .map((_, el) => $(el).attr('href'))
        .get()
        .map((h) => new URL(h, base).toString())
        .filter((h) => /\/assuntos\/noticias\/\d{4}\/[^/]+\/[^/]+/.test(h))
    ),
  extrairNoticia: ($) => ({
    titulo: $('h1.documentFirstHeading').first().text().trim(),
    resumo: $('.documentDescription').first().text().trim(),
    paragrafos: $('#parent-fieldname-text p').map((_, el) => $(el).text().trim()).get().filter(Boolean),
  }),
};

export const FONTES: Fonte[] = [
  contabeis('Portal Contábeis - Tributário', 'https://www.contabeis.com.br/conteudo/tributario/'),
  contabeis('Portal Contábeis - Trabalhista', 'https://www.contabeis.com.br/conteudo/trabalhista/'),
  receita,
];

// Busca até MAX_POR_FONTE notícias que ainda não estão no banco
export async function rasparFonte(fonte: Fonte): Promise<NoticiaRaspada[]> {
  const novas: NoticiaRaspada[] = [];
  try {
    const $lista = await baixarHtml(fonte.listagem);
    const links = fonte.extrairLinks($lista, fonte.listagem).slice(0, MAX_LINKS_EXAMINADOS);
    if (!links.length) console.log(`[robô] Nenhum link encontrado em ${fonte.listagem}`);

    for (const url of links) {
      if (novas.length >= MAX_POR_FONTE) break;

      const jaExiste = await prisma.noticia.findFirst({ where: { url_origem: url }, select: { id: true } });
      if (jaExiste) continue;

      try {
        const $art = await baixarHtml(url);
        const { titulo, resumo, paragrafos } = fonte.extrairNoticia($art);
        if (!titulo || !paragrafos.length) {
          console.log(`[robô] Título ou conteúdo não encontrado em ${url}`);
          continue;
        }
        novas.push({
          titulo,
          resumo,
          conteudo: montarConteudo(paragrafos),
          url_origem: url,
          fonte: fonte.nome,
          data_publicacao: extrairDataPublicacao($art),
        });
      } catch (erro) {
        console.error(`[robô] Erro ao ler ${url}:`, erro);
      }
    }
  } catch (erro) {
    console.error(`[robô] Erro ao ler a listagem ${fonte.listagem}:`, erro);
  }
  return novas;
}

async function slugUnico(titulo: string) {
  const base = slugify(titulo) || 'noticia';
  let slug = base;
  let contador = 1;
  while (await prisma.noticia.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${base}-${contador++}`;
  }
  return slug;
}

export type ResultadoSincronizacao = { salvas: number; excluidas: number };

// Remove do banco as notícias publicadas há mais de DIAS_RETENCAO dias
export async function excluirNoticiasAntigas(): Promise<number> {
  const { count } = await prisma.noticia.deleteMany({
    where: { data_publicacao: { lt: dataLimite() } },
  });
  return count;
}

// Raspa as fontes, salva as notícias novas e exclui as antigas.
export async function sincronizarNoticias(): Promise<ResultadoSincronizacao> {
  const porFonte = await Promise.all(FONTES.map(rasparFonte));
  const limite = dataLimite();
  let salvas = 0;
  const urlsSalvas = new Set<string>();

  for (const noticia of porFonte.flat()) {
    // A mesma notícia pode aparecer em duas listagens (ex.: Tributário e Trabalhista)
    if (urlsSalvas.has(noticia.url_origem)) continue;
    urlsSalvas.add(noticia.url_origem);
    // Não salva o que já nasceria vencido
    if (noticia.data_publicacao < limite) continue;

    await prisma.noticia.create({ data: { ...noticia, slug: await slugUnico(noticia.titulo) } });
    salvas++;
  }

  const excluidas = await excluirNoticiasAntigas();
  return { salvas, excluidas };
}

export function descreverResultado({ salvas, excluidas }: ResultadoSincronizacao) {
  const partes = [
    salvas === 1 ? "1 notícia nova salva" : `${salvas} notícias novas salvas`,
    excluidas === 1 ? `1 notícia com mais de ${DIAS_RETENCAO} dias excluída` : `${excluidas} notícias com mais de ${DIAS_RETENCAO} dias excluídas`,
  ];
  return partes.join(" e ") + ".";
}
