"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Handshake, LayoutDashboard, Newspaper } from "lucide-react";

const itens = [
  { href: "/admin", rotulo: "Dashboard", Icone: LayoutDashboard },
  { href: "/admin/servicos", rotulo: "Serviços", Icone: Briefcase },
  { href: "/admin/clientes", rotulo: "Clientes", Icone: Handshake },
  { href: "/admin/noticias", rotulo: "Notícias (Robô)", Icone: Newspaper },
];

export function MenuLateral() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 py-6 px-4 space-y-2">
      {itens.map(({ href, rotulo, Icone }) => {
        const ativo = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={ativo ? "page" : undefined}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              ativo ? "bg-white/10 text-white font-medium" : "text-gray-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icone className={`w-5 h-5 ${ativo ? "text-nzd-secondary" : ""}`} />
            {rotulo}
          </Link>
        );
      })}
    </nav>
  );
}
