import type { CategoriaRifa } from "@/models/types";
import type { RifaCardVM } from "@/controllers/rifa.controller";
import { categoriaLabel } from "@/lib/labels";
import { RifaCard } from "@/views/rifas/RifaCard";
import { FiltroCategorias } from "@/views/rifas/FiltroCategorias";
import estilos from "./ListaRifas.module.css";

interface ListaRifasProps {
  rifas: RifaCardVM[];
  categoria?: CategoriaRifa;
}

export function ListaRifas({ rifas, categoria }: ListaRifasProps) {
  return (
    <div className={estilos.pagina}>
      <header className={estilos.cabecalho}>
        <h1 className={estilos.titulo}>
          {categoria ? categoriaLabel[categoria] : "Todas as rifas"}
        </h1>
        <p className={estilos.subtitulo}>
          {rifas.length} {rifas.length === 1 ? "rifa disponível" : "rifas disponíveis"}
        </p>
      </header>

      <FiltroCategorias ativa={categoria} />

      {rifas.length === 0 ? (
        <p className={estilos.vazio}>Nenhuma rifa nesta categoria por enquanto.</p>
      ) : (
        <div className={estilos.grade}>
          {rifas.map((rifa) => (
            <RifaCard key={rifa.slug} rifa={rifa} />
          ))}
        </div>
      )}
    </div>
  );
}
