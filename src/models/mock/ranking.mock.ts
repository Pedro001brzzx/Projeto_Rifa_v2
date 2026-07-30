import type { ItemRanking, PeriodoRanking } from "@/models/types";

const avatar = (seed: string) => `https://picsum.photos/seed/${seed}/200/200`;

const base: ItemRanking[] = [
  { posicao: 1, usuarioId: "u2", nome: "Carlos Henrique Lima", avatarUrl: avatar("carlos"), cotasCompradas: 1240, premiosGanhos: 3 },
  { posicao: 2, usuarioId: "u3", nome: "Mariana Oliveira", avatarUrl: avatar("mariana"), cotasCompradas: 980, premiosGanhos: 1 },
  { posicao: 3, usuarioId: "u1", nome: "Ana Beatriz Souza", avatarUrl: avatar("ana"), cotasCompradas: 754, premiosGanhos: 2 },
  { posicao: 4, usuarioId: "u4", nome: "Rafael Torres", avatarUrl: avatar("rafael"), cotasCompradas: 610, premiosGanhos: 0 },
  { posicao: 5, usuarioId: "u5", nome: "Juliana Costa", avatarUrl: avatar("juliana"), cotasCompradas: 512, premiosGanhos: 1 },
  { posicao: 6, usuarioId: "u6", nome: "Bruno Almeida", avatarUrl: avatar("bruno"), cotasCompradas: 430, premiosGanhos: 0 },
  { posicao: 7, usuarioId: "u7", nome: "Patrícia Ramos", avatarUrl: avatar("patricia"), cotasCompradas: 388, premiosGanhos: 0 },
  { posicao: 8, usuarioId: "u8", nome: "Diego Fernandes", avatarUrl: avatar("diego"), cotasCompradas: 301, premiosGanhos: 1 },
];

/** Recortes por período — os números encolhem para janelas mais curtas. */
export const rankingMock: Record<PeriodoRanking, ItemRanking[]> = {
  geral: base,
  mes: base.map((i) => ({ ...i, cotasCompradas: Math.round(i.cotasCompradas * 0.35) })),
  semana: base.map((i) => ({ ...i, cotasCompradas: Math.round(i.cotasCompradas * 0.1) })),
};
