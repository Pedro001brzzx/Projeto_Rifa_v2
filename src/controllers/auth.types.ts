/** Tipos e estado do fluxo de auth — módulo comum (sem "use server"),
 *  para poder exportar valores usados no client. */

export interface EstadoAuth {
  ok: boolean;
  /** Mensagem geral (topo do formulário). */
  mensagem?: string;
  /** Erros por campo. */
  erros?: Record<string, string>;
}

export const estadoInicial: EstadoAuth = { ok: false };
