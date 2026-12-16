export const dynamic = 'force-dynamic';

import Image from "next/image";
import Link from "next/link";
import { PlusCircle, Pencil } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { enderecoLogo } from "@/lib/clientes";
import { BotaoExcluir } from "@/components/admin/BotaoExcluir";
import { excluirCliente } from "@/app/admin/actions";

export default async function AdminClientes() {
  await requireAdmin();

  const clientes = await prisma.cliente.findMany({
    orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
    select: { id: true, nome: true, logo_versao: true, mensagem: true, autor: true, ativo: true, ordem: true },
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

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
              <th className="py-4 px-6 font-semibold">Ordem</th>
              <th className="py-4 px-6 font-semibold">Logo</th>
              <th className="py-4 px-6 font-semibold">Empresa</th>
              <th className="py-4 px-6 font-semibold">Mensagem</th>
              <th className="py-4 px-6 font-semibold text-center">Status</th>
              <th className="py-4 px-6 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length > 0 ? (
              clientes.map((cliente) => (
                <tr key={cliente.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 text-gray-500 text-sm">{cliente.ordem}</td>
                  <td className="py-4 px-6">
                    <span className="grid place-items-center w-28 h-14 rounded-md bg-white border border-gray-100 p-2">
                      <Image src={enderecoLogo(cliente.id, cliente.logo_versao)} alt="" width={320} height={160} unoptimized className="max-h-10 w-auto max-w-full object-contain" />
                    </span>
                  </td>
                  <td className="py-4 px-6 font-medium text-gray-900">{cliente.nome}</td>
                  <td className="py-4 px-6 text-gray-500 text-sm max-w-xs">
                    {cliente.mensagem ? (
                      <>
                        <span className="block truncate">{cliente.mensagem}</span>
                        {cliente.autor && <span className="block text-xs text-gray-400">{cliente.autor}</span>}
                      </>
                    ) : (
                      <span className="text-gray-400">Só o logo</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${cliente.ativo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {cliente.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex justify-end items-center gap-2">
                      <Link href={`/admin/clientes/${cliente.id}`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Editar" aria-label={`Editar ${cliente.nome}`}>
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <BotaoExcluir id={cliente.id} titulo={cliente.nome} excluir={excluirCliente} />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-8 text-center text-gray-500">
                  Nenhum cliente cadastrado ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
