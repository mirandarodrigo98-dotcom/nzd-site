export const dynamic = 'force-dynamic';

import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { enderecoLogo } from "@/lib/clientes";
import { ClienteForm } from "@/components/admin/ClienteForm";

export default async function EditarCliente({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();

  const { id } = await params;
  const cliente = await prisma.cliente.findUnique({
    where: { id },
    select: { id: true, nome: true, logo_versao: true, mensagem: true, autor: true, cargo: true, ativo: true, ordem: true },
  });
  if (!cliente) notFound();

  const { logo_versao, ...dados } = cliente;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Editar Cliente</h1>
        <p className="text-gray-600 mt-1">{cliente.nome}</p>
      </div>
      <ClienteForm cliente={{ ...dados, logo: enderecoLogo(cliente.id, logo_versao) }} />
    </div>
  );
}
