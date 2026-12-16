export const dynamic = 'force-dynamic';

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ClienteForm } from "@/components/admin/ClienteForm";

export default async function NovoCliente() {
  await requireAdmin();

  const ultimo = await prisma.cliente.findFirst({ orderBy: { ordem: "desc" }, select: { ordem: true } });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Novo Cliente</h1>
        <p className="text-gray-600 mt-1">Cadastre o logo e, se tiver, a mensagem do cliente.</p>
      </div>
      <ClienteForm proximaOrdem={(ultimo?.ordem ?? 0) + 1} />
    </div>
  );
}
