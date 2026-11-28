"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Phone } from "lucide-react";
import { MenuCelular } from "@/components/MenuCelular";
import { AREA_CLIENTE_URL, CONTATO, NAVEGACAO } from "@/lib/contato";

// Acompanha a rolagem da página sem re-renderizar a cada pixel
function assinarRolagem(aviso: () => void) {
  window.addEventListener("scroll", aviso, { passive: true });
  return () => window.removeEventListener("scroll", aviso);
}

export function Header() {
  const pathname = usePathname();
  // Transparente sobre a abertura escura; branco ao rolar
  const rolou = useSyncExternalStore(
    assinarRolagem,
    () => window.scrollY > 24,
    () => false,
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        rolou
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(0,72,53,0.08),0_8px_30px_-12px_rgba(0,40,30,0.18)]"
          : "bg-transparent"
      }`}
    >
      {/* Faixa superior com telefone (só no computador, some ao rolar) */}
      <div
        className={`hidden lg:block overflow-hidden transition-all duration-500 ${
          rolou ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between py-2.5 text-xs text-white/60 border-b border-white/10">
          <span className="tracking-wide">Contabilidade consultiva · Volta Redonda/RJ · Atendimento em todo o Brasil</span>
          <a href={`tel:+55${CONTATO.telefones[0].replace(/\D/g, "")}`} className="inline-flex items-center gap-2 hover:text-ouro-300 transition-colors">
            <Phone className="w-3.5 h-3.5" /> {CONTATO.telefones[0]}
          </a>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between transition-all duration-500 ${rolou ? "h-[72px]" : "h-20 lg:h-24"}`}>
        <Link href="/" className="relative flex items-center shrink-0" aria-label="NZD Contabilidade — página inicial">
          {/* Logo branco sobre o fundo escuro; colorido quando o cabeçalho fica branco */}
          <Image
            src="/logo.png"
            alt="NZD Contabilidade"
            width={150}
            height={97}
            priority
            className={`h-11 lg:h-12 w-auto transition-opacity duration-500 brightness-0 invert ${rolou ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src="/logo.png"
            alt=""
            aria-hidden
            width={150}
            height={97}
            priority
            className={`absolute left-0 top-1/2 -translate-y-1/2 h-11 lg:h-12 w-auto transition-opacity duration-500 ${rolou ? "opacity-100" : "opacity-0"}`}
          />
        </Link>

        {/* Computador */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
          {NAVEGACAO.map((item) => {
            const ativo = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-[13.5px] font-semibold tracking-wide transition-colors after:absolute after:left-3.5 after:right-3.5 after:-bottom-0.5 after:h-px after:origin-left after:transition-transform after:duration-300 ${
                  rolou
                    ? "text-verde-800 hover:text-ouro-600 after:bg-ouro-500"
                    : "text-white/85 hover:text-white after:bg-ouro-400"
                } ${ativo ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
              >
                {item.rotulo}
              </Link>
            );
          })}
        </nav>

        <a
          href={AREA_CLIENTE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden lg:inline-flex items-center gap-2 pl-5 pr-4 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
            rolou
              ? "bg-verde-700 text-white hover:bg-verde-800 shadow-sm"
              : "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-verde-800 backdrop-blur"
          }`}
        >
          Área do Cliente <ArrowUpRight className="w-4 h-4" />
        </a>

        {/* Celular e tablet */}
        <MenuCelular itens={NAVEGACAO} areaClienteUrl={AREA_CLIENTE_URL} claro={!rolou} />
      </div>
    </header>
  );
}
