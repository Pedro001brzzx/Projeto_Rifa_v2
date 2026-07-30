import type { Centavos, ID, ISODate } from "./common";

export type StatusParticipacao =
  | "confirmada"
  | "aguardando_pagamento"
  | "premiada"
  | "nao_premiada";

export interface Participacao {
  id: ID;
  rifaId: ID;
  usuarioId: ID;
  /** Números das cotas compradas. */
  cotas: number[];
  quantidadeCotas: number;
  valorTotal: Centavos;
  dataCompra: ISODate;
  status: StatusParticipacao;
}
