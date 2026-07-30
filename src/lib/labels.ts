import type {
  CategoriaRifa,
  StatusRifa,
  StatusParticipacao,
  PeriodoRanking,
} from "@/models/types";

export const categoriaLabel: Record<CategoriaRifa, string> = {
  carros: "Carros",
  motos: "Motos",
  eletronicos: "Eletrônicos",
  dinheiro: "Dinheiro",
  imoveis: "Imóveis",
};

export const statusRifaLabel: Record<StatusRifa, string> = {
  ativa: "Aberta",
  encerrada: "Encerrada",
  em_breve: "Em breve",
};

export const statusParticipacaoLabel: Record<StatusParticipacao, string> = {
  confirmada: "Confirmada",
  aguardando_pagamento: "Aguardando pagamento",
  premiada: "Premiada",
  nao_premiada: "Não premiada",
};

export const periodoLabel: Record<PeriodoRanking, string> = {
  semana: "Esta semana",
  mes: "Este mês",
  geral: "Geral",
};

export const categoriasOrdenadas: CategoriaRifa[] = [
  "carros",
  "motos",
  "eletronicos",
  "dinheiro",
  "imoveis",
];

export const periodosOrdenados: PeriodoRanking[] = ["semana", "mes", "geral"];

/** Type guards para validar params vindos da URL. */
export function ehCategoria(v: string | undefined): v is CategoriaRifa {
  return v !== undefined && v in categoriaLabel;
}

export function ehPeriodo(v: string | undefined): v is PeriodoRanking {
  return v !== undefined && v in periodoLabel;
}
