"use client";

import { useRouter } from "next/navigation";
import type { CategoriaRifa } from "@/models/types";
import { categoriaLabel, categoriasOrdenadas } from "@/lib/labels";
import { rotas } from "@/lib/routes";
import estilos from "./FiltroCategorias.module.css";

interface FiltroCategoriasProps {
  ativa?: CategoriaRifa;
}

export function FiltroCategorias({ ativa }: FiltroCategoriasProps) {
  const router = useRouter();

  const ir = (categoria?: CategoriaRifa) => {
    router.push(categoria ? rotas.rifasPorCategoria(categoria) : rotas.rifas);
  };

  return (
    <div className={estilos.barra} role="tablist" aria-label="Filtrar por categoria">
      <button
        type="button"
        role="tab"
        aria-selected={!ativa}
        className={`${estilos.chip} ${!ativa ? estilos.ativo : ""}`}
        onClick={() => ir(undefined)}
      >
        Todas
      </button>
      {categoriasOrdenadas.map((cat) => (
        <button
          key={cat}
          type="button"
          role="tab"
          aria-selected={ativa === cat}
          className={`${estilos.chip} ${ativa === cat ? estilos.ativo : ""}`}
          onClick={() => ir(cat)}
        >
          {categoriaLabel[cat]}
        </button>
      ))}
    </div>
  );
}
