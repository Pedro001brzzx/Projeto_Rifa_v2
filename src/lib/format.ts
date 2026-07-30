import type { Centavos } from "@/models/types";

/** Converte centavos (inteiro) em texto BRL: 59 -> "R$ 0,59". */
export function formatarCentavos(valor: Centavos): string {
  return (valor / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/** Número puro em texto BRL sem símbolo: 1234 -> "1.234". */
export function formatarNumero(valor: number): string {
  return valor.toLocaleString("pt-BR");
}

/** Fração 0..1 (ou 0..100) em porcentagem arredondada: 0.84 -> "84%". */
export function formatarPercent(fracao: number): string {
  const pct = fracao <= 1 ? fracao * 100 : fracao;
  return `${Math.round(pct)}%`;
}

/** Progresso de cotas vendidas em fração 0..1, limitado. */
export function progressoFracao(vendidas: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, vendidas / total));
}

/** ISO date -> "30/07/2026". */
export function formatarData(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** ISO date -> "30 de julho de 2026". */
export function formatarDataLonga(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
