export const dynamic = 'force-dynamic';

import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { enderecoLogo } from "@/lib/clientes";
import { ListaClientes } from "@/components/admin/ListaClientes";

export default async function AdminClientes() {
  await requireAdmin();

  const clientes = await prisma.cliente.findMany({
    orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
    select: { id: true, nome: true, logo_versao: true, mensagem: true, autor: true, ativo: true },
  });

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clientes e Depoimentos</h1>
          <p className="text-gray-600 mt-1">Os logos aparecem na faixa de clientes; quem tem mensagem aparece também nos depoimentos.</p>
        </div>
        <Link href="/admin/clientes/novo" className="bg-nzd-primary hover:bg-nzd-primary/90 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all shadow-sm flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          Novo Cliente
        </Link>
      </div>

      <ListaClientes clientes={clientes.map(({ logo_versao, ...c }) => ({ ...c, logo: enderecoLogo(c.id, logo_versao) }))} />
    </div>
  );
}
