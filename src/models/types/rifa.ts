import type { Centavos, ID, ISODate } from "./common";

export type CategoriaRifa =
  | "carros"
  | "motos"
  | "eletronicos"
  | "dinheiro"
  | "imoveis";

export type StatusRifa = "ativa" | "encerrada" | "em_breve";

export interface Rifa {
  id: ID;
  slug: string;
  titulo: string;
  descricao: string;
  imagens: string[];
  categoria: CategoriaRifa;
  premio: string;
  precoPorCota: Centavos;
  cotasTotal: number;
  cotasVendidas: number;
  /** Referência do sorteio (ex.: "Loteria Federal 30/07"). */
  referenciaSorteio: string;
  dataSorteio: ISODate;
  status: StatusRifa;
  destaque: boolean;
}
