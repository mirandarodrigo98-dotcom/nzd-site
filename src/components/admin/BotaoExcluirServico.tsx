"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { excluirServico } from "@/app/admin/actions";

// Exclusão em dois passos (sem janela pop-up do navegador)
export function BotaoExcluirServico({ id, titulo }: { id: string; titulo: string }) {
  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, iniciar] = useTransition();

  if (!confirmando) {
    return (
      <button
        type="button"
        onClick={() => setConfirmando(true)}
        className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
        title="Excluir"
        aria-label={`Excluir ${titulo}`}
      >
        <Trash2 className="w-4 h-4" />
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className="text-gray-700">Excluir?</span>
      <button
        type="button"
        disabled={excluindo}
        onClick={() =>
          iniciar(async () => {
            const dados = new FormData();
            dados.set("id", id);
            await excluirServico(dados);
          })
        }
        className="px-3 py-1 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50"
      >
        {excluindo ? "Excluindo..." : "Sim"}
      </button>
      <button
        type="button"
        disabled={excluindo}
        onClick={() => setConfirmando(false)}
        className="px-3 py-1 rounded-md bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200"
      >
        Não
      </button>
    </span>
  );
}
