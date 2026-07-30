import { participacaoRepository, usuarioRepository } from "@/models/repositories";
import { formatarCentavos, formatarDataLonga, formatarNumero } from "@/lib/format";

export interface PerfilVM {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  avatarUrl: string;
  membroDesdeFormatado: string;
  totalParticipacoes: string;
  totalCotas: string;
  totalInvestidoFormatado: string;
}

export async function carregarPerfil(): Promise<PerfilVM> {
  const usuario = await usuarioRepository.atual();
  const participacoes = await participacaoRepository.doUsuario(usuario.id);

  const totalCotas = participacoes.reduce((s, p) => s + p.quantidadeCotas, 0);
  const totalInvestido = participacoes.reduce((s, p) => s + p.valorTotal, 0);

  return {
    nome: usuario.nome,
    email: usuario.email,
    telefone: usuario.telefone,
    cpf: usuario.cpf,
    avatarUrl: usuario.avatarUrl,
    membroDesdeFormatado: formatarDataLonga(usuario.membroDesde),
    totalParticipacoes: formatarNumero(participacoes.length),
    totalCotas: formatarNumero(totalCotas),
    totalInvestidoFormatado: formatarCentavos(totalInvestido),
  };
}
