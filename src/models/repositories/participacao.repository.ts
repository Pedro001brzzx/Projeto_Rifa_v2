import type { ID, Participacao } from "@/models/types";
import { participacoesMock } from "@/models/mock/participacoes.mock";

export interface ParticipacaoRepository {
  doUsuario(usuarioId: ID): Promise<Participacao[]>;
}

export class ParticipacaoRepositoryMock implements ParticipacaoRepository {
  async doUsuario(usuarioId: ID): Promise<Participacao[]> {
    return participacoesMock.filter((p) => p.usuarioId === usuarioId);
  }
}
