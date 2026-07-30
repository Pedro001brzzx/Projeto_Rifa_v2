"use client";

import { useMemo, useState } from "react";
import { formatarCentavos, formatarNumero } from "@/lib/format";
import { Botao } from "@/views/ui";
import estilos from "./SeletorCotas.module.css";

interface SeletorCotasProps {
  precoPorCotaCentavos: number;
  precoPorCotaFormatado: string;
  desabilitado?: boolean;
}

const atalhos = [1, 5, 10, 25, 50, 100];
const MAX = 9999;

export function SeletorCotas({
  precoPorCotaCentavos,
  precoPorCotaFormatado,
  desabilitado,
}: SeletorCotasProps) {
  const [qtd, setQtd] = useState(5);

  const ajustar = (delta: number) =>
    setQtd((v) => Math.min(MAX, Math.max(1, v + delta)));

  const definir = (v: number) => setQtd(Math.min(MAX, Math.max(1, v)));

  const total = useMemo(
    () => formatarCentavos(precoPorCotaCentavos * qtd),
    [precoPorCotaCentavos, qtd],
  );

  return (
    <div className={estilos.seletor}>
      <div className={estilos.linhaPreco}>
        <span className={estilos.rotulo}>Valor por cota</span>
        <strong className={estilos.preco}>{precoPorCotaFormatado}</strong>
      </div>

      <div className={estilos.atalhos}>
        {atalhos.map((a) => (
          <button
            key={a}
            type="button"
            className={estilos.atalho}
            onClick={() => ajustar(a)}
            disabled={desabilitado}
          >
            +{a}
          </button>
        ))}
      </div>

      <div className={estilos.contador}>
        <button
          type="button"
          className={estilos.passo}
          onClick={() => ajustar(-1)}
          aria-label="Remover uma cota"
          disabled={desabilitado}
        >
          −
        </button>
        <input
          className={estilos.input}
          type="number"
          min={1}
          max={MAX}
          value={qtd}
          onChange={(e) => definir(Number(e.target.value) || 1)}
          disabled={desabilitado}
          aria-label="Quantidade de cotas"
        />
        <button
          type="button"
          className={estilos.passo}
          onClick={() => ajustar(1)}
          aria-label="Adicionar uma cota"
          disabled={desabilitado}
        >
          +
        </button>
      </div>

      <div className={estilos.total}>
        <span>{formatarNumero(qtd)} cotas</span>
        <strong className={estilos.totalValor}>{total}</strong>
      </div>

      <Botao larguraTotal tamanho="lg" disabled={desabilitado}>
        {desabilitado ? "Rifa indisponível" : "Participar agora"}
      </Botao>
      <p className={estilos.aviso}>
        Pagamento via Pix. O checkout ainda não está disponível nesta fase.
      </p>
    </div>
  );
}
