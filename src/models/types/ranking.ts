import type { ID } from "./common";

export type PeriodoRanking = "semana" | "mes" | "geral";

export interface ItemRanking {
  posicao: number;
  usuarioId: ID;
  nome: string;
  avatarUrl: string;
  cotasCompradas: number;
  premiosGanhos: number;
}
