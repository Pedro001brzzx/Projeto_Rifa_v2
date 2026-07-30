import type { StatusParticipacao } from "@/models/types";
import { participacaoRepository, rifaRepository, usuarioRepository } from "@/models/repositories";
import { formatarCentavos, formatarData, formatarNumero } from "@/lib/format";
import { statusParticipacaoLabel } from "@/lib/labels";

export interface ParticipacaoVM {
  id: string;
  rifaTitulo: string;
  rifaImagem: string;
  rifaSlug: string;
  quantidadeCotasFormatado: string;
  cotas: string[];
  valorTotalFormatado: string;
  dataCompraFormatada: string;
  status: StatusParticipacao;
  statusLabel: string;
}

export async function minhasParticipacoes(): Promise<ParticipacaoVM[]> {
  const usuario = await usuarioRepository.atual();
  const participacoes = await participacaoRepository.doUsuario(usuario.id);

  const vms = await Promise.all(
    participacoes.map(async (p): Promise<ParticipacaoVM> => {
      const rifa = await rifaRepository.porId(p.rifaId);
      return {
        id: p.id,
        rifaTitulo: rifa?.titulo ?? "Rifa removida",
        rifaImagem: rifa?.imagens[0] ?? "",
        rifaSlug: rifa?.slug ?? "",
        quantidadeCotasFormatado: `${formatarNumero(p.quantidadeCotas)} ${
          p.quantidadeCotas === 1 ? "cota" : "cotas"
        }`,
        cotas: p.cotas.map((c) => c.toString().padStart(6, "0")),
        valorTotalFormatado: formatarCentavos(p.valorTotal),
        dataCompraFormatada: formatarData(p.dataCompra),
        status: p.status,
        statusLabel: statusParticipacaoLabel[p.status],
      };
    }),
  );

  // Mais recentes primeiro.
  return vms.reverse();
}
