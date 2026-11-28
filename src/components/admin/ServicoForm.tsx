"use client";

import { useActionState } from "react";
import Link from "next/link";
import { salvarServico, type EstadoServico } from "@/app/admin/actions";
import { ICONES_SERVICO, IconeServico } from "@/components/IconeServico";

type Servico = {
  id: string;
  titulo: string;
  descricao: string;
  icone: string | null;
  ativo: boolean;
  ordem: number;
};

const campo =
  "w-full px-4 py-3 rounded-md border border-gray-200 focus:ring-2 focus:ring-nzd-secondary/50 focus:border-nzd-secondary outline-none transition-all text-gray-800";
const rotulo = "block text-sm font-bold text-nzd-primary mb-2";

export function ServicoForm({ servico, proximaOrdem = 0 }: { servico?: Servico; proximaOrdem?: number }) {
  const [estado, salvar, salvando] = useActionState<EstadoServico, FormData>(salvarServico, null);

  return (
    <form action={salvar} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 space-y-6 max-w-2xl">
      {servico && <input type="hidden" name="id" value={servico.id} />}

      {estado?.erro && (
        <div role="alert" className="p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md font-medium">
          {estado.erro}
        </div>
      )}

      <div>
        <label htmlFor="titulo" className={rotulo}>Nome do serviço</label>
        <input id="titulo" name="titulo" required maxLength={80} defaultValue={servico?.titulo} className={campo} placeholder="Ex.: Planejamento Tributário" />
      </div>

      <div>
        <label htmlFor="descricao" className={rotulo}>Descrição</label>
        <textarea id="descricao" name="descricao" required maxLength={400} rows={4} defaultValue={servico?.descricao} className={campo} placeholder="Texto curto que aparece no cartão da página inicial." />
        <p className="text-xs text-gray-500 mt-1">Até 400 caracteres.</p>
      </div>

      <fieldset>
        <legend className={rotulo}>Ícone</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ICONES_SERVICO.map((icone, i) => (
            <label
              key={icone.nome}
              className="flex flex-col items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-nzd-secondary has-[:checked]:border-nzd-secondary has-[:checked]:bg-nzd-secondary/10 transition-colors"
            >
              <input
                type="radio"
                name="icone"
                value={icone.nome}
                defaultChecked={servico ? servico.icone === icone.nome : i === 0}
                className="sr-only"
              />
              <IconeServico nome={icone.nome} className="w-7 h-7 text-nzd-primary" />
              <span className="text-xs text-gray-600 text-center">{icone.rotulo}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="ordem" className={rotulo}>Ordem de exibição</label>
          <input id="ordem" name="ordem" type="number" min={0} max={999} defaultValue={servico?.ordem ?? proximaOrdem} className={campo} />
          <p className="text-xs text-gray-500 mt-1">Números menores aparecem primeiro.</p>
        </div>
        <div className="flex items-center gap-3 sm:pt-8">
          <input id="ativo" name="ativo" type="checkbox" defaultChecked={servico?.ativo ?? true} className="w-5 h-5 accent-nzd-primary" />
          <label htmlFor="ativo" className="text-sm font-medium text-gray-700">Mostrar na página inicial</label>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={salvando}
          className="bg-nzd-primary hover:bg-nzd-primary/90 text-white px-6 py-3 rounded-md font-bold transition-colors shadow-sm disabled:opacity-50"
        >
          {salvando ? "Salvando..." : "Salvar"}
        </button>
        <Link href="/admin/servicos" className="px-6 py-3 rounded-md font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
