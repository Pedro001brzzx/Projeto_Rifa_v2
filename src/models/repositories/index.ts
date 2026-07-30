/* Ponto único de troca mock -> API real.
   Para ligar o back-end, basta implementar a mesma interface e trocar a
   instância aqui — nenhum controller, view ou rota muda. */

import { RifaRepositoryMock, type RifaRepository } from "./rifa.repository";
import { UsuarioRepositoryMock, type UsuarioRepository } from "./usuario.repository";
import { ParticipacaoRepositoryMock, type ParticipacaoRepository } from "./participacao.repository";
import { RankingRepositoryMock, type RankingRepository } from "./ranking.repository";

export const rifaRepository: RifaRepository = new RifaRepositoryMock();
export const usuarioRepository: UsuarioRepository = new UsuarioRepositoryMock();
export const participacaoRepository: ParticipacaoRepository = new ParticipacaoRepositoryMock();
export const rankingRepository: RankingRepository = new RankingRepositoryMock();

export type {
  RifaRepository,
  UsuarioRepository,
  ParticipacaoRepository,
  RankingRepository,
};
export type { FiltroRifas } from "./rifa.repository";
