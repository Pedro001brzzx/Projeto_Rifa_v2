# Bala Premiações — Frontend

Plataforma de rifas online. Next.js 15 (App Router) + TypeScript strict + CSS Modules.
Esta fase cobre **apenas o front**: as 8 telas aprovadas convertidas em componentes,
consumindo dados **mock tipados** prontos para virar API.

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build |
| `npm run lint` | ESLint (config oficial do Next) |
| `npm run typecheck` | `tsc --noEmit` |

## Arquitetura — MVC

A separação é física, não só conceitual: cada camada mora em uma pasta e só
conhece a camada de baixo.

```
src/
├── models/          MODEL   — o que os dados SÃO
│   ├── types/         Entidades do domínio (Rifa, Usuário, Participação, Ranking)
│   ├── mock/          Dados de desenvolvimento
│   └── repositories/  Contratos de acesso + implementação mock
│
├── controllers/     CONTROLLER — o que o sistema FAZ
│   ├── rifa.controller.ts
│   ├── perfil.controller.ts
│   ├── participacao.controller.ts
│   ├── ranking.controller.ts
│   └── auth.controller.ts   (Server Actions)
│
├── views/           VIEW — como o sistema APARECE
│   ├── layout/        Cabeçalho, Rodapé
│   ├── ui/            Primitivos (Botão, Campo, Selo, BarraProgresso, Ícone)
│   ├── home/ auth/ rifas/ participacoes/ ranking/ perfil/ comum/
│   └── (cada componente: Componente.tsx + Componente.module.css + index.ts)
│
├── app/             ROTAS — camada fina que só liga controller → view
├── lib/             Utilidades puras (formatação, máscaras, rotas)
└── styles/          Tokens de design + reset global
```

### Regra de dependência

```
app/ ──▶ controllers/ ──▶ models/repositories/ ──▶ models/mock/
  └────▶ views/ ──▶ views/ui/ + lib/
```

- **View nunca importa repositório nem mock.** Ela recebe um *view-model* pronto.
- **Controller nunca renderiza.** Ele traduz entidade → view-model, já formatado.
- **Arquivo de rota nunca tem lógica.** Chama o controller, passa para a view.

Na prática: uma página em `app/` costuma ter menos de 20 linhas.

### Por que view-models

O controller entrega strings prontas (`precoPorCotaFormatado: "R$ 0,59"`,
`progressoFormatado: "84%"`) em vez de números crus. Isso mantém regra de negócio,
formatação e i18n fora do JSX — a view vira declarativa e trivial de testar.

## Trocando o mock por API real

Um arquivo. `src/models/repositories/index.ts`:

```ts
export const rifaRepository: RifaRepository = new RifaRepositoryMock();
// vira
export const rifaRepository: RifaRepository = new RifaRepositoryHttp(env.API_URL);
```

Basta a nova classe implementar a mesma interface. Nenhum controller, view ou rota
muda — os métodos dos repositórios já são `async` justamente por isso.

## Decisões que valem registrar

**Dinheiro em centavos (inteiro).** Todo valor monetário trafega como `Centavos`
(`59` = R$ 0,59). Elimina erro de ponto flutuante em soma de carrinho e é o formato
que Pix, Stripe e Pagar.me esperam. A conversão para texto acontece só em
`lib/format.ts`.

**CSS Modules, não styled-components.** Com App Router, styled-components exige
`"use client"` em tudo que estiliza e um registry de SSR. CSS Modules funciona nativo
em Server Components — hoje só 6 componentes precisam ser client.

**Tokens em CSS custom properties.** Toda cor, espaçamento, raio e escala tipográfica
vive em `styles/tokens.css`, extraída do tema das telas originais. Trocar a paleta
inteira é editar um arquivo.

**Estado de filtro na URL.** `/rifas?categoria=carros` e `/ranking?periodo=geral`.
Resultado compartilhável, indexável e filtrado no servidor.

**Server Components por padrão.** Só viram client os que precisam de interação:
`Cabecalho`, `Campo`, `SeletorCotas`, `GaleriaRifa`, `Perfil`, `FiltroCategorias`,
`Login`, `Cadastro`.

## Telas

| Rota | View | Estado |
| --- | --- | --- |
| `/` | `views/home` | ✅ |
| `/login` | `views/auth/Login` | ✅ |
| `/cadastro` | `views/auth/Cadastro` | ✅ |
| `/rifas` | `views/rifas/ListaRifas` | ✅ |
| `/rifas/[slug]` | `views/rifas/DetalheRifa` | ✅ |
| `/minhas-participacoes` | `views/participacoes` | ✅ |
| `/ranking` | `views/ranking` | ✅ |
| `/perfil` | `views/perfil` | ✅ |
| `/ganhadores` `/duvidas` `/termos` `/privacidade` `/contato` | `views/comum/EmBreve` | 🚧 placeholder |

## Pendências conhecidas

- Imagens vêm de URLs do Google (export do design). Migrar para `next/image` +
  CDN próprio antes de produção — é o que destrava otimização e LCP.
- `auth.controller.ts` valida mas não persiste. Falta provedor de auth e sessão.
- Checkout/pagamento (Pix) ainda não existe: o botão "Participar agora" calcula o
  total mas não abre cobrança.
- Telas de ganhadores e dúvidas ainda não foram desenhadas.
