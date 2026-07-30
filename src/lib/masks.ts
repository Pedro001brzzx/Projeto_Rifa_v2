/** Máscaras de input — puras, sem estado. Recebem string, devolvem string. */

const soDigitos = (v: string): string => v.replace(/\D/g, "");

/** "12345678901" -> "123.456.789-01" (aplica progressivamente). */
export function mascaraCpf(valor: string): string {
  const d = soDigitos(valor).slice(0, 11);
  return d
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

/** "11987654321" -> "(11) 98765-4321". */
export function mascaraTelefone(valor: string): string {
  const d = soDigitos(valor).slice(0, 11);
  if (d.length <= 10) {
    return d
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
  return d
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

export function apenasDigitos(valor: string): string {
  return soDigitos(valor);
}
