"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { deleteSession } from "@/lib/session";
import { atualizacaoMensal } from "@/lib/atualizacaoMensal";
import { ICONES_SERVICO } from "@/components/IconeServico";

// Toda ação abaixo confere a sessão: Server Actions podem ser chamadas
// diretamente por POST, então não basta o proxy proteger a página.

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

// ---------- Robô de notícias ----------

export type EstadoSincronizacao = { ok: boolean; mensagem: string } | null;

export async function sincronizarAgora(): Promise<EstadoSincronizacao> {
  await requireAdmin();
  try {
    const { mensagem } = await atualizacaoMensal();
    revalidatePath("/", "layout");
    return { ok: true, mensagem };
  } catch (erro) {
    console.error("Erro ao sincronizar pelo painel:", erro);
    return { ok: false, mensagem: "Não foi possível sincronizar agora. Tente novamente em alguns minutos." };
  }
}

// ---------- Serviços ----------

export type EstadoServico = { erro: string } | null;

const NOMES_ICONES: readonly string[] = ICONES_SERVICO.map((i) => i.nome);

export async function salvarServico(_anterior: EstadoServico, formData: FormData): Promise<EstadoServico> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const titulo = String(formData.get("titulo") ?? "").trim();
  const descricao = String(formData.get("descricao") ?? "").trim();
  const iconeBruto = String(formData.get("icone") ?? "");
  const icone = NOMES_ICONES.includes(iconeBruto) ? iconeBruto : null;
  const ordem = Number.parseInt(String(formData.get("ordem") ?? "0"), 10);
  const ativo = formData.get("ativo") === "on";

  if (!titulo) return { erro: "Informe o nome do serviço." };
  if (titulo.length > 80) return { erro: "O nome do serviço deve ter no máximo 80 caracteres." };
  if (!descricao) return { erro: "Informe a descrição do serviço." };
  if (descricao.length > 400) return { erro: "A descrição deve ter no máximo 400 caracteres." };
  if (!Number.isFinite(ordem) || ordem < 0 || ordem > 999) return { erro: "A ordem deve ser um número entre 0 e 999." };

  const dados = { titulo, descricao, icone, ordem, ativo };

  if (id) {
    const existe = await prisma.servico.findUnique({ where: { id }, select: { id: true } });
    if (!existe) return { erro: "Este serviço não existe mais." };
    await prisma.servico.update({ where: { id }, data: dados });
  } else {
    await prisma.servico.create({ data: dados });
  }

  revalidatePath("/");
  revalidatePath("/admin/servicos");
  redirect("/admin/servicos");
}

export async function excluirServico(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) {
    await prisma.servico.deleteMany({ where: { id } });
  }
  revalidatePath("/");
  revalidatePath("/admin/servicos");
}

// ---------- Clientes (logos e depoimentos) ----------

export type EstadoCliente = { erro: string } | null;

const TAMANHO_MAXIMO_LOGO = 600 * 1024;

// Confere pelo conteúdo do arquivo (não pelo nome) se é mesmo PNG ou WebP
function tipoDaImagem(bytes: Buffer): string | null {
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function salvarCliente(_anterior: EstadoCliente, formData: FormData): Promise<EstadoCliente> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const nome = String(formData.get("nome") ?? "").trim();
  const mensagem = String(formData.get("mensagem") ?? "").trim() || null;
  const autor = String(formData.get("autor") ?? "").trim() || null;
  const cargo = String(formData.get("cargo") ?? "").trim() || null;
  const ativo = formData.get("ativo") === "on";
  const arquivo = formData.get("logo");

  if (!nome) return { erro: "Informe o nome da empresa." };
  if (nome.length > 80) return { erro: "O nome da empresa deve ter no máximo 80 caracteres." };
  if (mensagem && mensagem.length > 600) return { erro: "A mensagem deve ter no máximo 600 caracteres." };
  if (mensagem && !autor) return { erro: "Informe o nome de quem deu o depoimento." };
  if (autor && autor.length > 80) return { erro: "O nome da pessoa deve ter no máximo 80 caracteres." };
  if (cargo && cargo.length > 80) return { erro: "O cargo deve ter no máximo 80 caracteres." };

  let logo: { logo: Buffer; logo_tipo: string } | null = null;
  if (arquivo instanceof File && arquivo.size > 0) {
    if (arquivo.size > TAMANHO_MAXIMO_LOGO) return { erro: "O logo ficou muito pesado. Tente outra imagem." };
    const bytes = Buffer.from(await arquivo.arrayBuffer());
    const logo_tipo = tipoDaImagem(bytes);
    if (!logo_tipo) return { erro: "Não foi possível ler o logo. Use uma imagem PNG, JPG, WebP ou SVG." };
    logo = { logo: bytes, logo_tipo };
  }

  const dados = { nome, mensagem, autor, cargo, ativo };

  if (id) {
    const existe = await prisma.cliente.findUnique({ where: { id }, select: { id: true } });
    if (!existe) return { erro: "Este cliente não existe mais." };
    await prisma.cliente.update({
      where: { id },
      data: logo ? { ...dados, ...logo, logo_versao: { increment: 1 } } : dados,
    });
  } else {
    if (!logo) return { erro: "Escolha o logo da empresa." };
    // Entra no fim da lista; a ordem é mudada depois, na tela de clientes
    const { _max } = await prisma.cliente.aggregate({ _max: { ordem: true } });
    await prisma.cliente.create({ data: { ...dados, ...logo, ordem: (_max.ordem ?? 0) + 1 } });
  }

  revalidatePath("/");
  revalidatePath("/admin/clientes");
  redirect("/admin/clientes");
}

// Recebe os clientes na ordem em que devem aparecer e numera de 1 em diante
export async function ordenarClientes(ids: string[]): Promise<void> {
  await requireAdmin();
  if (!Array.isArray(ids) || ids.length > 1000 || !ids.every((id) => typeof id === "string")) {
    throw new Error("Lista de clientes inválida.");
  }

  await prisma.$executeRaw`
    UPDATE "clientes" AS c
    SET "ordem" = v.posicao::int
    FROM unnest(${ids}::text[]) WITH ORDINALITY AS v(id, posicao)
    WHERE c."id" = v.id`;

  revalidatePath("/");
  revalidatePath("/admin/clientes");
}

export async function excluirCliente(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) {
    await prisma.cliente.deleteMany({ where: { id } });
  }
  revalidatePath("/");
  revalidatePath("/admin/clientes");
}
