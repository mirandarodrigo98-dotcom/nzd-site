"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageUp } from "lucide-react";
import { salvarCliente, type EstadoCliente } from "@/app/admin/actions";
import { prepararLogo } from "@/lib/prepararLogo";

type Cliente = {
  id: string;
  nome: string;
  logo: string; // endereço da imagem atual
  mensagem: string | null;
  autor: string | null;
  cargo: string | null;
  ativo: boolean;
  ordem: number;
};

const campo =
  "w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-nzd-secondary/50 focus:border-nzd-secondary outline-none transition-all text-gray-800";
const rotulo = "block text-sm font-bold text-nzd-primary mb-2";

export function ClienteForm({ cliente, proximaOrdem = 0 }: { cliente?: Cliente; proximaOrdem?: number }) {
  const [estado, salvar, salvando] = useActionState<EstadoCliente, FormData>(salvarCliente, null);
  const [novoLogo, setNovoLogo] = useState<{ blob: Blob; endereco: string } | null>(null);
  const [preparando, setPreparando] = useState(false);
  const [erroLogo, setErroLogo] = useState<string | null>(null);

  // Libera a memória da prévia quando ela é trocada ou a tela fecha
  useEffect(() => {
    if (!novoLogo) return;
    return () => URL.revokeObjectURL(novoLogo.endereco);
  }, [novoLogo]);

  async function escolherLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const entrada = e.target;
    const arquivo = entrada.files?.[0];
    if (!arquivo) return;
    setErroLogo(null);
    setPreparando(true);
    try {
      const blob = await prepararLogo(arquivo);
      setNovoLogo({ blob, endereco: URL.createObjectURL(blob) });
    } catch (erro) {
      setErroLogo(
        erro instanceof Error && erro.message === "LOGO_BRANCO"
          ? "Este logo é todo branco e não apareceria no site, que tem fundo branco. Use a versão colorida ou escura."
          : "Não foi possível abrir essa imagem. Use um arquivo PNG, JPG, WebP ou SVG.",
      );
    } finally {
      setPreparando(false);
      entrada.value = ""; // permite escolher o mesmo arquivo de novo
    }
  }

  // onSubmit em vez de action: se der erro, o React não apaga o que foi digitado
  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    if (novoLogo) dados.set("logo", novoLogo.blob, "logo");
    startTransition(() => salvar(dados));
  }

  const logoExibido = novoLogo?.endereco ?? cliente?.logo;
  const erro = erroLogo ?? estado?.erro;

  return (
    <form onSubmit={enviar} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 space-y-6 max-w-2xl">
      {cliente && <input type="hidden" name="id" value={cliente.id} />}

      <div>
        <label htmlFor="nome" className={rotulo}>Nome da empresa</label>
        <input id="nome" name="nome" required maxLength={80} defaultValue={cliente?.nome} className={campo} placeholder="Ex.: Padaria Central" />
      </div>

      <div>
        <p className={rotulo}>Logo da empresa</p>
        <label className="flex flex-col sm:flex-row items-center gap-5 p-4 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-nzd-secondary focus-within:border-nzd-secondary focus-within:ring-2 focus-within:ring-nzd-secondary/50 transition-colors">
          <span className="grid place-items-center w-56 h-28 shrink-0 rounded-md bg-white border border-gray-100 p-3">
            {logoExibido ? (
              <Image src={logoExibido} alt="Prévia do logo" width={320} height={160} unoptimized className="max-h-20 w-auto max-w-full object-contain" />
            ) : (
              <ImageUp className="w-8 h-8 text-gray-300" />
            )}
          </span>
          <span className="text-sm text-gray-600">
            <span className="block font-bold text-nzd-primary">
              {preparando ? "Preparando imagem..." : logoExibido ? "Trocar logo" : "Escolher logo"}
            </span>
            PNG, JPG, WebP ou SVG. O tamanho é ajustado automaticamente.
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            aria-label="Logo da empresa"
            onChange={escolherLogo}
            className="sr-only"
          />
        </label>
      </div>

      <div>
        <label htmlFor="mensagem" className={rotulo}>Mensagem do cliente <span className="font-normal text-gray-500">(opcional)</span></label>
        <textarea id="mensagem" name="mensagem" maxLength={600} rows={5} defaultValue={cliente?.mensagem ?? ""} className={campo} placeholder="O depoimento, com as palavras do cliente." />
        <p className="text-xs text-gray-500 mt-1">Até 600 caracteres. Sem mensagem, a empresa aparece só na faixa de logos.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="autor" className={rotulo}>Quem deu o depoimento</label>
          <input id="autor" name="autor" maxLength={80} defaultValue={cliente?.autor ?? ""} className={campo} placeholder="Ex.: Maria da Silva" />
        </div>
        <div>
          <label htmlFor="cargo" className={rotulo}>Cargo <span className="font-normal text-gray-500">(opcional)</span></label>
          <input id="cargo" name="cargo" maxLength={80} defaultValue={cliente?.cargo ?? ""} className={campo} placeholder="Ex.: Sócia-fundadora" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="ordem" className={rotulo}>Ordem de exibição</label>
          <input id="ordem" name="ordem" type="number" min={0} max={999} defaultValue={cliente?.ordem ?? proximaOrdem} className={campo} />
          <p className="text-xs text-gray-500 mt-1">Números menores aparecem primeiro.</p>
        </div>
        <div className="flex items-center gap-3 sm:pt-8">
          <input id="ativo" name="ativo" type="checkbox" defaultChecked={cliente?.ativo ?? true} className="w-5 h-5 accent-nzd-primary" />
          <label htmlFor="ativo" className="text-sm font-medium text-gray-700">Mostrar na página inicial</label>
        </div>
      </div>

      {erro && (
        <div role="alert" className="p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md font-medium">
          {erro}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={salvando || preparando}
          className="bg-nzd-primary hover:bg-nzd-primary/90 text-white px-6 py-3 rounded-md font-bold transition-colors shadow-sm disabled:opacity-50"
        >
          {salvando ? "Salvando..." : "Salvar"}
        </button>
        <Link href="/admin/clientes" className="px-6 py-3 rounded-md font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
