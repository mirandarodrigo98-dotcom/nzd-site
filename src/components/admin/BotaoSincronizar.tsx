"use client";

import { startTransition, useActionState } from "react";
import { RefreshCw } from "lucide-react";
import { sincronizarAgora, type EstadoSincronizacao } from "@/app/admin/actions";

// variante "card": usado nas Ações Rápidas do dashboard
// variante "botao": usado no topo da página de notícias
export function BotaoSincronizar({ variante }: { variante: "card" | "botao" }) {
  const [estado, executar, carregando] = useActionState<EstadoSincronizacao>(sincronizarAgora, null);

  const clicar = () => startTransition(executar);

  const aviso = estado && (
    <p
      role="status"
      className={`text-sm font-medium mt-3 ${estado.ok ? "text-green-700" : "text-red-600"}`}
    >
      {estado.mensagem}
    </p>
  );

  if (variante === "card") {
    return (
      <div>
        <button
          type="button"
          onClick={clicar}
          disabled={carregando}
          className="w-full flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-nzd-primary hover:bg-gray-50 transition-all text-left disabled:opacity-60 disabled:cursor-wait"
        >
          <RefreshCw className={`w-6 h-6 text-nzd-primary ${carregando ? "animate-spin" : ""}`} />
          <div>
            <h4 className="font-bold text-gray-900">
              {carregando ? "Sincronizando... (pode levar até 1 minuto)" : "Forçar Sincronização do Robô"}
            </h4>
            <p className="text-xs text-gray-500">Busca novas notícias na Receita e Contábeis agora mesmo.</p>
          </div>
        </button>
        {aviso}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end">
      <button
        type="button"
        onClick={clicar}
        disabled={carregando}
        className="bg-nzd-secondary hover:bg-nzd-secondary/90 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all shadow-sm flex items-center gap-2 disabled:opacity-60 disabled:cursor-wait"
      >
        <RefreshCw className={`w-5 h-5 ${carregando ? "animate-spin" : ""}`} />
        {carregando ? "Sincronizando..." : "Sincronizar Agora"}
      </button>
      {aviso}
    </div>
  );
}
