export const dynamic = 'force-dynamic';

import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ServicoForm } from "@/components/admin/ServicoForm";

export default async function EditarServico({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();

  const { id } = await params;
  const servico = await prisma.servico.findUnique({ where: { id } });
  if (!servico) notFound();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Editar Serviço</h1>
        <p className="text-gray-600 mt-1">{servico.titulo}</p>
      </div>
      <ServicoForm servico={servico} />
    </div>
  );
}
