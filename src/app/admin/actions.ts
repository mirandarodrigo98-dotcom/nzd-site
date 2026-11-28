"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { deleteSession } from "@/lib/session";
import { descreverResultado, sincronizarNoticias } from "@/lib/sincronizarNoticias";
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
    const resultado = await sincronizarNoticias();
    revalidatePath("/", "layout");
    return { ok: true, mensagem: descreverResultado(resultado) };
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
