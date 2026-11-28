import Image from "next/image";
import { LogOut } from "lucide-react";
import { MenuLateral } from "@/components/admin/MenuLateral";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

export const metadata = {
  title: "Painel Administrativo | NZD",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const usuario = await requireAdmin();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Menu Lateral (Sidebar) */}
      <aside className="w-64 bg-nzd-primary text-white flex flex-col shadow-xl hidden md:flex">
        <div className="p-6 border-b border-white/10">
          <Image src="/logo.png" alt="NZD Contabilidade" width={140} height={48} className="h-auto w-auto max-h-10 brightness-0 invert mb-2" />
          <p className="text-gray-400 text-xs mt-1">Painel de Gestão</p>
        </div>

        <MenuLateral />

        <div className="p-4 border-t border-white/10">
          <p className="px-4 pb-3 text-xs text-gray-400 truncate" title={usuario.email}>
            {usuario.nome}
          </p>
          <form action={logout}>
            <button type="submit" className="flex items-center gap-3 px-4 py-3 w-full rounded-lg hover:bg-red-500/20 text-gray-300 hover:text-red-400 transition-colors">
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </form>
        </div>
      </aside>

      {/* Área Principal */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        <header className="bg-white border-b border-gray-200 py-4 px-8 flex justify-between items-center md:hidden">
          <Image src="/logo.png" alt="NZD Contabilidade" width={100} height={35} className="h-auto w-auto max-h-8" />
          <form action={logout}>
            <button type="submit" className="flex items-center gap-2 p-2 bg-gray-100 rounded-md text-sm text-gray-700">
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </form>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}