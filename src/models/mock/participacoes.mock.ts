import type { Participacao } from "@/models/types";

export const participacoesMock: Participacao[] = [
  {
    id: "p1",
    rifaId: "r1",
    usuarioId: "u1",
    cotas: [10234, 10235, 88012, 120944, 300111],
    quantidadeCotas: 5,
    valorTotal: 295,
    dataCompra: "2026-07-20T14:32:00.000Z",
    status: "confirmada",
  },
  {
    id: "p2",
    rifaId: "r2",
    usuarioId: "u1",
    cotas: [4501, 4502],
    quantidadeCotas: 2,
    valorTotal: 198,
    dataCompra: "2026-07-25T09:10:00.000Z",
    status: "aguardando_pagamento",
  },
  {
    id: "p3",
    rifaId: "r6",
    usuarioId: "u1",
    cotas: [199, 200, 201],
    quantidadeCotas: 3,
    valorTotal: 45,
    dataCompra: "2026-07-01T18:45:00.000Z",
    status: "nao_premiada",
  },
  {
    id: "p4",
    rifaId: "r3",
    usuarioId: "u1",
    cotas: [15001],
    quantidadeCotas: 1,
    valorTotal: 25,
    dataCompra: "2026-07-28T21:05:00.000Z",
    status: "confirmada",
  },
];
