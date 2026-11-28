import { BarChart3, Banknote, Building2, Calculator, CheckCircle2, RefreshCcw, Scale, Stethoscope, Users } from "lucide-react";

// Ícones disponíveis para os serviços (o nome é o que fica salvo no banco)
export const ICONES_SERVICO = [
  { nome: "BarChart3", rotulo: "Gráfico" },
  { nome: "Calculator", rotulo: "Calculadora" },
  { nome: "Users", rotulo: "Pessoas" },
  { nome: "Building2", rotulo: "Prédio" },
  { nome: "Banknote", rotulo: "Dinheiro" },
  { nome: "RefreshCcw", rotulo: "Recuperação" },
  { nome: "Stethoscope", rotulo: "Saúde" },
  { nome: "Scale", rotulo: "Balança (Jurídico)" },
] as const;

export function IconeServico({ nome, className }: { nome: string | null; className?: string }) {
  const props = { className: className ?? "w-8 h-8 text-nzd-secondary" };
  switch (nome) {
    case "BarChart3": return <BarChart3 {...props} />;
    case "Calculator": return <Calculator {...props} />;
    case "Users": return <Users {...props} />;
    case "Building2": return <Building2 {...props} />;
    case "Banknote": return <Banknote {...props} />;
    case "RefreshCcw": return <RefreshCcw {...props} />;
    case "Stethoscope": return <Stethoscope {...props} />;
    case "Scale": return <Scale {...props} />;
    default: return <CheckCircle2 {...props} />;
  }
}
