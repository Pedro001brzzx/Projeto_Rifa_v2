import type { ID, ISODate } from "./common";

export interface Usuario {
  id: ID;
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  avatarUrl: string;
  membroDesde: ISODate;
}
