import Link from "next/link";
import Image from "next/image";
import { MenuCelular } from "@/components/MenuCelular";

const AREA_CLIENTE_URL = "https://nzdcontabilidade.app.questorpublico.com.br/";

const itens = [
  { href: "/", rotulo: "Início" },
  { href: "/quem-somos", rotulo: "Quem Somos" },
  { href: "/#solucoes", rotulo: "Soluções" },
  { href: "/#conteudos", rotulo: "Conteúdos" },
  { href: "/#contato", rotulo: "Contato" },
];

export function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      <Link href="/" className="flex items-center">
        <Image src="/logo.png" alt="NZD Contabilidade" width={140} height={48} className="h-auto w-auto max-h-12" priority />
      </Link>

      {/* Computador e tablet */}
      <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
        {itens.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-nzd-secondary transition-colors">
            {item.rotulo}
          </Link>
        ))}
      </nav>
      <a
        href={AREA_CLIENTE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-block bg-nzd-primary hover:bg-nzd-primary/90 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all shadow-sm hover:shadow"
      >
        Área do Cliente
      </a>

      {/* Celular */}
      <MenuCelular itens={itens} areaClienteUrl={AREA_CLIENTE_URL} />
    </header>
  );
}
