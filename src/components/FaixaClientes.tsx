import Image from "next/image";

type ClienteFaixa = { id: string; nome: string; logo: string };

// Com poucos logos, a faixa rolando repetiria a mesma empresa lado a lado;
// nesse caso eles ficam parados e centralizados.
const MINIMO_PARA_ROLAR = 5;
// Cada metade da faixa precisa ser mais larga que a tela para a volta não aparecer
const MINIMO_POR_METADE = 10;

function Logo({ cliente, repetido = false }: { cliente: ClienteFaixa; repetido?: boolean }) {
  return (
    <li className="grid place-items-center shrink-0 w-40 md:w-52 h-16 px-4 md:px-5" aria-hidden={repetido || undefined}>
      <Image
        src={cliente.logo}
        alt={repetido ? "" : cliente.nome}
        width={320}
        height={160}
        unoptimized
        className="max-h-14 w-auto max-w-full object-contain"
      />
    </li>
  );
}

export function FaixaClientes({ clientes }: { clientes: ClienteFaixa[] }) {
  const rolar = clientes.length >= MINIMO_PARA_ROLAR;
  const repeticoes = Math.ceil(MINIMO_POR_METADE / clientes.length);
  const metade = Array.from({ length: repeticoes }, () => clientes).flat();

  return (
    <section aria-label="Empresas atendidas pela NZD" className="bg-white py-12 lg:py-14 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-ouro-600">
          Empresas que caminham com a NZD
        </p>
        {rolar ? (
          <div className="faixa-clientes mt-8 overflow-hidden">
            <div className="flex w-max faixa-rolando" style={{ animationDuration: `${metade.length * 4}s` }}>
              {[0, 1].map((copia) => (
                <ul key={copia} className="flex shrink-0 items-center" aria-hidden={copia === 1 || undefined}>
                  {metade.map((c, i) => (
                    <Logo key={i} cliente={c} repetido={copia === 1 || i >= clientes.length} />
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ) : (
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-y-6">
            {clientes.map((c) => (
              <Logo key={c.id} cliente={c} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
