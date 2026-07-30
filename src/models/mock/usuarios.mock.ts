import type { Usuario } from "@/models/types";

const avatar = (seed: string) => `https://picsum.photos/seed/${seed}/200/200`;

/** Usuário "logado" desta fase (auth ainda não persiste sessão). */
export const usuarioAtualMock: Usuario = {
  id: "u1",
  nome: "Ana Beatriz Souza",
  email: "ana.souza@email.com",
  telefone: "(11) 98765-4321",
  cpf: "123.456.789-01",
  avatarUrl: avatar("ana"),
  membroDesde: "2025-02-14T00:00:00.000Z",
};

export const usuariosMock: Usuario[] = [
  usuarioAtualMock,
  {
    id: "u2",
    nome: "Carlos Henrique Lima",
    email: "carlos.lima@email.com",
    telefone: "(21) 99888-1122",
    cpf: "987.654.321-00",
    avatarUrl: avatar("carlos"),
    membroDesde: "2024-11-03T00:00:00.000Z",
  },
  {
    id: "u3",
    nome: "Mariana Oliveira",
    email: "mari.oliveira@email.com",
    telefone: "(31) 98123-4567",
    cpf: "456.789.123-00",
    avatarUrl: avatar("mariana"),
    membroDesde: "2025-05-20T00:00:00.000Z",
  },
];
