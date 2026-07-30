/** Identificador de entidade. */
export type ID = string;

/** Valor monetário em centavos (inteiro). 59 = R$ 0,59.
 *  Formato esperado por Pix, Stripe e Pagar.me — evita erro de float. */
export type Centavos = number;

/** Data no formato ISO 8601 (ex.: "2026-07-30T00:00:00.000Z"). */
export type ISODate = string;
