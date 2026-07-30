import type { PeriodoRanking } from "@/models/types";
import { rankingRepository, usuarioRepository } from "@/models/repositories";
import { formatarNumero } from "@/lib/format";
import { periodoLabel } from "@/lib/labels";

export interface ItemRankingVM {
  posicao: number;
  posicaoLabel: string;
  nome: string;
  avatarUrl: string;
  cotasFormatado: string;
  premiosFormatado: string;
  ehUsuarioAtual: boolean;
  medalha: "ouro" | "prata" | "bronze" | null;
}

export interface RankingVM {
  periodo: PeriodoRanking;
  periodoLabel: string;
  itens: ItemRankingVM[];
}

const medalhaPara = (posicao: number): ItemRankingVM["medalha"] =>
  posicao === 1 ? "ouro" : posicao === 2 ? "prata" : posicao === 3 ? "bronze" : null;

export async function carregarRanking(periodo: PeriodoRanking): Promise<RankingVM> {
  const [itens, usuario] = await Promise.all([
    rankingRepository.listar(periodo),
    usuarioRepository.atual(),
  ]);

  return {
    periodo,
    periodoLabel: periodoLabel[periodo],
    itens: itens.map((i) => ({
      posicao: i.posicao,
      posicaoLabel: `${i.posicao}º`,
      nome: i.nome,
      avatarUrl: i.avatarUrl,
      cotasFormatado: `${formatarNumero(i.cotasCompradas)} cotas`,
      premiosFormatado:
        i.premiosGanhos === 0
          ? "—"
          : `${i.premiosGanhos} ${i.premiosGanhos === 1 ? "prêmio" : "prêmios"}`,
      ehUsuarioAtual: i.usuarioId === usuario.id,
      medalha: medalhaPara(i.posicao),
    })),
  };
}
