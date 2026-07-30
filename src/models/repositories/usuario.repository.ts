import type { ID, Usuario } from "@/models/types";
import { usuarioAtualMock, usuariosMock } from "@/models/mock/usuarios.mock";

export interface UsuarioRepository {
  /** Usuário autenticado da sessão atual. */
  atual(): Promise<Usuario>;
  porId(id: ID): Promise<Usuario | null>;
}

export class UsuarioRepositoryMock implements UsuarioRepository {
  async atual(): Promise<Usuario> {
    return usuarioAtualMock;
  }

  async porId(id: ID): Promise<Usuario | null> {
    return usuariosMock.find((u) => u.id === id) ?? null;
  }
}
