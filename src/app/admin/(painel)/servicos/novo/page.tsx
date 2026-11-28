export const dynamic = 'force-dynamic';

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ServicoForm } from "@/components/admin/ServicoForm";

export default async function NovoServico() {
  await requireAdmin();

  const ultimo = await prisma.servico.findFirst({ orderBy: { ordem: "desc" }, select: { ordem: true } });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Novo Serviço</h1>
        <p className="text-gray-600 mt-1">Cadastre uma solução para aparecer na página inicial.</p>
      </div>
      <ServicoForm proximaOrdem={(ultimo?.ordem ?? 0) + 1} />
    </div>
  );
}
