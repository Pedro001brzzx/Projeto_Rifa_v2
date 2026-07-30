import type { CategoriaRifa, ID, Rifa } from "@/models/types";
import { rifasMock } from "@/models/mock/rifas.mock";

export interface FiltroRifas {
  categoria?: CategoriaRifa;
}

/** Contrato de acesso a rifas. A view nunca conhece a implementação. */
export interface RifaRepository {
  listar(filtro?: FiltroRifas): Promise<Rifa[]>;
  porSlug(slug: string): Promise<Rifa | null>;
  porId(id: ID): Promise<Rifa | null>;
  destaques(): Promise<Rifa[]>;
}

export class RifaRepositoryMock implements RifaRepository {
  async listar(filtro?: FiltroRifas): Promise<Rifa[]> {
    if (!filtro?.categoria) return [...rifasMock];
    return rifasMock.filter((r) => r.categoria === filtro.categoria);
  }

  async porSlug(slug: string): Promise<Rifa | null> {
    return rifasMock.find((r) => r.slug === slug) ?? null;
  }

  async porId(id: ID): Promise<Rifa | null> {
    return rifasMock.find((r) => r.id === id) ?? null;
  }

  async destaques(): Promise<Rifa[]> {
    return rifasMock.filter((r) => r.destaque);
  }
}
