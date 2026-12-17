"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronUp, ChevronsUp, GripVertical, Pencil } from "lucide-react";
import { excluirCliente, ordenarClientes } from "@/app/admin/actions";
import { BotaoExcluir } from "@/components/admin/BotaoExcluir";

type Cliente = {
  id: string;
  nome: string;
  logo: string;
  mensagem: string | null;
  autor: string | null;
  ativo: boolean;
};

type Situacao = "salvando" | "salvo" | "erro" | null;

const botaoMover =
  "p-1.5 rounded-md text-gray-500 hover:bg-gray-200 hover:text-nzd-primary disabled:opacity-25 disabled:pointer-events-none transition-colors";

// Lista que pode ser reordenada arrastando as linhas (computador) ou pelas
// setas (celular e teclado). Cada mudança é salva sozinha.
export function ListaClientes({ clientes }: { clientes: Cliente[] }) {
  // Ordem escolhida na tela; enquanto for null, vale a que veio do banco
  const [ordem, setOrdem] = useState<string[] | null>(null);
  const [arrastando, setArrastando] = useState<string | null>(null);
  const [situacao, setSituacao] = useState<Situacao>(null);
  const pendente = useRef<string[] | null>(null);
  const salvando = useRef(false);
  // Durante o arrasto os eventos chegam mais rápido que a tela se redesenha;
  // aqui ficam sempre os valores mais recentes
  const arrasto = useRef<{ id: string; ids: string[]; mudou: boolean } | null>(null);

  const posicao = new Map(ordem?.map((id, i) => [id, i]));
  const lista = ordem
    ? [...clientes].sort((a, b) => (posicao.get(a.id) ?? Infinity) - (posicao.get(b.id) ?? Infinity) || 0)
    : clientes;

  // Um salvamento por vez; se a ordem mudar no meio, só a última é enviada depois
  async function salvar(ids: string[]) {
    pendente.current = ids;
    if (salvando.current) return;
    salvando.current = true;
    setSituacao("salvando");
    try {
      while (pendente.current) {
        const enviar = pendente.current;
        pendente.current = null;
        await ordenarClientes(enviar);
      }
      setSituacao("salvo");
    } catch {
      pendente.current = null;
      setOrdem(null); // volta a mostrar a ordem que está valendo no site
      setSituacao("erro");
    } finally {
      salvando.current = false;
    }
  }

  function mover(id: string, destino: number) {
    const ids = lista.map((c) => c.id).filter((outro) => outro !== id);
    ids.splice(destino, 0, id);
    setOrdem(ids);
    return ids;
  }

  function encaixar(linhaAlvo: HTMLElement, y: number) {
    const atual = arrasto.current;
    if (!atual) return;
    const origem = atual.ids.indexOf(atual.id);
    const alvo = atual.ids.indexOf(linhaAlvo.dataset.cliente ?? "");
    if (alvo < 0 || origem === alvo) return;
    // Só troca depois de passar do meio da linha, para ela não ficar pulando
    const linha = linhaAlvo.getBoundingClientRect();
    const abaixoDoMeio = y > linha.top + linha.height / 2;
    const destino = origem < alvo ? (abaixoDoMeio ? alvo : alvo - 1) : abaixoDoMeio ? alvo + 1 : alvo;
    if (destino === origem) return;
    const ids = atual.ids.filter((id) => id !== atual.id);
    ids.splice(destino, 0, atual.id);
    arrasto.current = { ...atual, ids, mudou: true };
    setOrdem(ids);
  }

  function passarPorCima(e: React.DragEvent<HTMLTableRowElement>) {
    if (!arrasto.current) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    encaixar(e.currentTarget, e.clientY);
  }

  function terminarArrasto(e: React.DragEvent<HTMLTableRowElement>) {
    // Num movimento rápido o navegador pode não avisar a última posição;
    // por isso confere a linha que está no ponto em que o mouse foi solto
    const linha = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("tr[data-cliente]");
    if (linha) encaixar(linha, e.clientY);

    const final = arrasto.current;
    arrasto.current = null;
    setArrastando(null);
    if (final?.mudou) salvar(final.ids);
  }

  if (clientes.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm py-8 text-center text-gray-500">
        Nenhum cliente cadastrado ainda.
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-sm">
        <p className="text-gray-600">Para mudar a ordem no site, arraste a linha ou use as setas. A ordem é salva sozinha.</p>
        <p role="status" className={`font-semibold ${situacao === "erro" ? "text-red-600" : "text-green-700"}`}>
          {situacao === "salvando" && "Salvando ordem..."}
          {situacao === "salvo" && "Ordem salva"}
          {situacao === "erro" && "Não foi possível salvar a ordem. Atualize a página e tente de novo."}
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
              <th className="py-4 px-4 font-semibold">Ordem</th>
              <th className="py-4 px-4 font-semibold">Logo</th>
              <th className="py-4 px-4 font-semibold">Empresa</th>
              <th className="py-4 px-4 font-semibold">Mensagem</th>
              <th className="py-4 px-4 font-semibold text-center">Status</th>
              <th className="py-4 px-4 font-semibold text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((cliente, i) => (
              <tr
                key={cliente.id}
                data-cliente={cliente.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", cliente.nome);
                  arrasto.current = { id: cliente.id, ids: lista.map((c) => c.id), mudou: false };
                  setArrastando(cliente.id);
                }}
                onDragOver={passarPorCima}
                onDrop={passarPorCima}
                onDragEnd={terminarArrasto}
                className={`border-b border-gray-100 transition-colors cursor-grab active:cursor-grabbing ${
                  arrastando === cliente.id ? "bg-nzd-secondary/15" : "hover:bg-gray-50"
                }`}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1">
                    <GripVertical className="w-4 h-4 text-gray-400 shrink-0" aria-hidden />
                    <span className="w-7 text-center text-sm font-semibold text-gray-700 tabular-nums">{i + 1}</span>
                    <button type="button" disabled={i === 0} onClick={() => salvar(mover(cliente.id, i - 1))} className={botaoMover} title="Subir" aria-label={`Subir ${cliente.nome}`}>
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button type="button" disabled={i === lista.length - 1} onClick={() => salvar(mover(cliente.id, i + 1))} className={botaoMover} title="Descer" aria-label={`Descer ${cliente.nome}`}>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button type="button" disabled={i === 0} onClick={() => salvar(mover(cliente.id, 0))} className={botaoMover} title="Mover para o primeiro lugar" aria-label={`Mover ${cliente.nome} para o primeiro lugar`}>
                      <ChevronsUp className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="grid place-items-center w-28 h-14 rounded-md bg-white border border-gray-100 p-2">
                    <Image src={cliente.logo} alt="" width={320} height={160} unoptimized draggable={false} className="max-h-10 w-auto max-w-full object-contain" />
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-gray-900">{cliente.nome}</td>
                <td className="py-3 px-4 text-gray-500 text-sm max-w-xs">
                  {cliente.mensagem ? (
                    <>
                      <span className="block truncate">{cliente.mensagem}</span>
                      {cliente.autor && <span className="block text-xs text-gray-400">{cliente.autor}</span>}
                    </>
                  ) : (
                    <span className="text-gray-400">Só o logo</span>
                  )}
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${cliente.ativo ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {cliente.ativo ? "Ativo" : "Inativo"}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex justify-end items-center gap-2">
                    <Link href={`/admin/clientes/${cliente.id}`} draggable={false} className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Editar" aria-label={`Editar ${cliente.nome}`}>
                      <Pencil className="w-4 h-4" />
                    </Link>
                    <BotaoExcluir id={cliente.id} titulo={cliente.nome} excluir={excluirCliente} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
