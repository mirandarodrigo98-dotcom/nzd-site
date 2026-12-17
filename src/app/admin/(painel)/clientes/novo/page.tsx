export const dynamic = 'force-dynamic';

import { requireAdmin } from "@/lib/auth";
import { ClienteForm } from "@/components/admin/ClienteForm";

export default async function NovoCliente() {
  await requireAdmin();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Novo Cliente</h1>
        <p className="text-gray-600 mt-1">Cadastre o logo e, se tiver, a mensagem do cliente. Ele entra no fim da lista.</p>
      </div>
      <ClienteForm />
    </div>
  );
}
