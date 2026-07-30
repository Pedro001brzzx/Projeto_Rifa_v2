import type { CategoriaRifa, StatusRifa } from "@/models/types";
import { rifaRepository } from "@/models/repositories";
import {
  formatarCentavos,
  formatarNumero,
  formatarPercent,
  formatarDataLonga,
  progressoFracao,
} from "@/lib/format";
import { categoriaLabel, statusRifaLabel } from "@/lib/labels";

/** View-model de card de rifa: tudo já formatado para a view. */
export interface RifaCardVM {
  slug: string;
  titulo: string;
  imagem: string;
  categoria: CategoriaRifa;
  categoriaLabel: string;
  premio: string;
  precoPorCotaFormatado: string;
  progressoFormatado: string;
  /** 0..100, pronto para largura da barra. */
  progressoPercent: number;
  statusLabel: string;
  status: StatusRifa;
  destaque: boolean;
}

export interface DetalheRifaVM extends RifaCardVM {
  descricao: string;
  imagens: string[];
  cotasTotalFormatado: string;
  cotasVendidasFormatado: string;
  cotasRestantesFormatado: string;
  referenciaSorteio: string;
  dataSorteioFormatada: string;
  /** Preço unitário em centavos, para o SeletorCotas calcular total no client. */
  precoPorCotaCentavos: number;
  encerrada: boolean;
}

function paraCard(r: Awaited<ReturnType<typeof rifaRepository.porSlug>>): RifaCardVM {
  // r nunca é null aqui (chamado após checagem), mas o tipo obriga o guard.
  if (!r) throw new Error("Rifa inexistente");
  const fracao = progressoFracao(r.cotasVendidas, r.cotasTotal);
  return {
    slug: r.slug,
    titulo: r.titulo,
    imagem: r.imagens[0],
    categoria: r.categoria,
    categoriaLabel: categoriaLabel[r.categoria],
    premio: r.premio,
    precoPorCotaFormatado: formatarCentavos(r.precoPorCota),
    progressoFormatado: formatarPercent(fracao),
    progressoPercent: Math.round(fracao * 100),
    statusLabel: statusRifaLabel[r.status],
    status: r.status,
    destaque: r.destaque,
  };
}

export async function listarRifas(categoria?: CategoriaRifa): Promise<RifaCardVM[]> {
  const rifas = await rifaRepository.listar(categoria ? { categoria } : undefined);
  return rifas.map(paraCard);
}

export async function rifasDestaque(): Promise<RifaCardVM[]> {
  const rifas = await rifaRepository.destaques();
  return rifas.map(paraCard);
}

export async function detalheRifa(slug: string): Promise<DetalheRifaVM | null> {
  const r = await rifaRepository.porSlug(slug);
  if (!r) return null;

  const card = paraCard(r);
  const restantes = Math.max(0, r.cotasTotal - r.cotasVendidas);

  return {
    ...card,
    descricao: r.descricao,
    imagens: r.imagens,
    cotasTotalFormatado: formatarNumero(r.cotasTotal),
    cotasVendidasFormatado: formatarNumero(r.cotasVendidas),
    cotasRestantesFormatado: formatarNumero(restantes),
    referenciaSorteio: r.referenciaSorteio,
    dataSorteioFormatada: formatarDataLonga(r.dataSorteio),
    precoPorCotaCentavos: r.precoPorCota,
    encerrada: r.status !== "ativa",
  };
}
