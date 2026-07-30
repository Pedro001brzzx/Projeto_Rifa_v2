"use client";

import { useRouter } from "next/navigation";
import type { PeriodoRanking } from "@/models/types";
import { periodoLabel, periodosOrdenados } from "@/lib/labels";
import { rotas } from "@/lib/routes";
import estilos from "./SeletorPeriodo.module.css";

export function SeletorPeriodo({ ativo }: { ativo: PeriodoRanking }) {
  const router = useRouter();

  return (
    <div className={estilos.grupo} role="tablist" aria-label="Período do ranking">
      {periodosOrdenados.map((p) => (
        <button
          key={p}
          type="button"
          role="tab"
          aria-selected={ativo === p}
          className={`${estilos.opcao} ${ativo === p ? estilos.ativo : ""}`}
          onClick={() => router.push(rotas.rankingPorPeriodo(p))}
        >
          {periodoLabel[p]}
        </button>
      ))}
    </div>
  );
}
