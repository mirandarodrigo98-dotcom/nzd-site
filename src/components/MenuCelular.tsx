"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { CONTATO, WHATSAPP_URL } from "@/lib/contato";

type Item = { href: string; rotulo: string };

// Botão "sanduíche" e menu em tela cheia, visíveis só em telas pequenas (celular e tablet)
export function MenuCelular({
  itens,
  areaClienteUrl,
  claro,
}: {
  itens: Item[];
  areaClienteUrl: string;
  claro: boolean;
}) {
  const pathname = usePathname();
  // Guarda em qual página o menu foi aberto: ao trocar de página, ele fecha sozinho
  const [abertoEm, setAbertoEm] = useState<string | null>(null);
  const aberto = abertoEm === pathname;
  const fechar = () => setAbertoEm(null);

  // Fecha com a tecla Esc e trava a rolagem do fundo enquanto aberto
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setAbertoEm(null);
    window.addEventListener("keydown", aoTeclar);
    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAntes;
    };
  }, [aberto]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setAbertoEm(pathname)}
        aria-expanded={aberto}
        aria-controls="menu-celular"
        aria-label="Abrir menu"
        className={`p-2 -mr-2 rounded-full transition-colors ${claro ? "text-white hover:bg-white/10" : "text-verde-800 hover:bg-verde-50"}`}
      >
        <Menu className="w-7 h-7" />
      </button>

      {/* Renderizado direto no <body> para cobrir a tela toda (o cabeçalho com desfoque "prenderia" o menu) */}
      {aberto && createPortal(
        <div
          id="menu-celular"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] bg-verde-900 text-white flex flex-col overflow-y-auto surgir"
          style={{ animationDuration: "0.4s" }}
        >
          <div className="absolute inset-0 fundo-grade pointer-events-none" />
          <div className="relative flex items-center justify-between h-20 px-6 border-b border-white/10">
            <Image src="/logo.png" alt="NZD Contabilidade" width={150} height={97} className="h-11 w-auto brightness-0 invert" />
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar menu"
              className="p-2 -mr-2 rounded-full text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <nav className="relative flex-1 px-6 pt-6" aria-label="Menu do celular">
            <ul>
              {itens.map((item, i) => (
                <li key={item.href} className="surgir" style={{ animationDelay: `${80 + i * 50}ms` }}>
                  <Link
                    href={item.href}
                    onClick={fechar}
                    className="group flex items-baseline gap-4 py-4 border-b border-white/10"
                  >
                    <span className="text-xs font-bold text-ouro-400 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-serif text-3xl group-hover:text-ouro-300 transition-colors">{item.rotulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative px-6 pb-8 pt-6 space-y-3">
            <a
              href={areaClienteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-ouro-500 hover:bg-ouro-400 text-verde-950 px-5 py-4 rounded-full font-bold transition-colors"
            >
              Área do Cliente <ArrowUpRight className="w-5 h-5" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full ring-1 ring-white/25 px-5 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
            >
              Fale com um especialista
            </a>
            <div className="flex flex-col items-center gap-1 pt-4 text-sm text-white/60">
              <span className="inline-flex items-center gap-2"><Phone className="w-4 h-4" /> {CONTATO.telefones.join(" · ")}</span>
              <span className="inline-flex items-center gap-2"><Mail className="w-4 h-4" /> {CONTATO.email}</span>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
