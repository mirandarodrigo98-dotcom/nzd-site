"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

type Item = { href: string; rotulo: string };

// Botão "sanduíche" e menu suspenso, visíveis só em telas pequenas (celular)
export function MenuCelular({ itens, areaClienteUrl }: { itens: Item[]; areaClienteUrl: string }) {
  const pathname = usePathname();
  // Guarda em qual página o menu foi aberto: ao trocar de página, ele fecha sozinho
  const [abertoEm, setAbertoEm] = useState<string | null>(null);
  const aberto = abertoEm === pathname;
  const setAberto = (valor: boolean | ((atual: boolean) => boolean)) => {
    const novo = typeof valor === "function" ? valor(aberto) : valor;
    setAbertoEm(novo ? pathname : null);
  };

  // Fecha com a tecla Esc
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setAbertoEm(null);
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="menu-celular"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className="p-2 rounded-md text-nzd-primary hover:bg-gray-100 transition-colors"
      >
        {aberto ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>

      {aberto && (
        <>
          {/* Fundo escurecido: tocar fora fecha o menu */}
          <div className="fixed inset-0 top-[81px] bg-black/30 z-40" onClick={() => setAberto(false)} aria-hidden="true" />
          <nav
            id="menu-celular"
            className="absolute left-0 right-0 top-full z-50 bg-white border-b border-gray-100 shadow-lg px-6 py-4"
          >
            <ul className="flex flex-col">
              {itens.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setAberto(false)}
                    className="block py-3 text-base font-medium text-gray-700 hover:text-nzd-secondary border-b border-gray-100"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={areaClienteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-center bg-nzd-primary hover:bg-nzd-primary/90 text-white px-5 py-3 rounded-md font-semibold"
            >
              Área do Cliente
            </a>
          </nav>
        </>
      )}
    </div>
  );
}
