// Etiqueta pequena acima dos títulos ("— Sobre a NZD")
export function Etiqueta({ children, escuro = false }: { children: React.ReactNode; escuro?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] ${
        escuro ? "text-ouro-400" : "text-ouro-600"
      }`}
    >
      <span className={`h-px w-8 ${escuro ? "bg-ouro-400" : "bg-ouro-500"}`} />
      {children}
    </p>
  );
}

// Título de seção padrão: etiqueta + título serifado + texto de apoio
export function TituloSecao({
  etiqueta,
  titulo,
  texto,
  escuro = false,
  centralizado = false,
  className = "",
}: {
  etiqueta: string;
  titulo: React.ReactNode;
  texto?: React.ReactNode;
  escuro?: boolean;
  centralizado?: boolean;
  className?: string;
}) {
  return (
    <div className={`${centralizado ? "text-center mx-auto flex flex-col items-center" : ""} max-w-3xl ${className}`}>
      <Etiqueta escuro={escuro}>{etiqueta}</Etiqueta>
      <h2
        className={`mt-5 font-serif text-4xl md:text-5xl leading-[1.08] tracking-tight text-balance ${
          escuro ? "text-white" : "text-verde-900"
        }`}
      >
        {titulo}
      </h2>
      {texto && (
        <p className={`mt-6 text-lg leading-relaxed text-pretty ${escuro ? "text-white/70" : "text-slate-600"}`}>{texto}</p>
      )}
    </div>
  );
}
