/** Fonte única das rotas do app. Evita URLs mágicas espalhadas pela view. */

export const rotas = {
  home: "/",
  login: "/login",
  cadastro: "/cadastro",
  rifas: "/rifas",
  rifa: (slug: string) => `/rifas/${slug}`,
  rifasPorCategoria: (categoria: string) => `/rifas?categoria=${categoria}`,
  minhasParticipacoes: "/minhas-participacoes",
  ranking: "/ranking",
  rankingPorPeriodo: (periodo: string) => `/ranking?periodo=${periodo}`,
  perfil: "/perfil",
  ganhadores: "/ganhadores",
  duvidas: "/duvidas",
  termos: "/termos",
  privacidade: "/privacidade",
  contato: "/contato",
} as const;
