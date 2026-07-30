import type { ItemRanking, PeriodoRanking } from "@/models/types";
import { rankingMock } from "@/models/mock/ranking.mock";

export interface RankingRepository {
  listar(periodo: PeriodoRanking): Promise<ItemRanking[]>;
}

export class RankingRepositoryMock implements RankingRepository {
  async listar(periodo: PeriodoRanking): Promise<ItemRanking[]> {
    return rankingMock[periodo];
  }
}
