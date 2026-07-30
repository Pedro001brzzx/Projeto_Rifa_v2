import type { RifaCardVM } from "@/controllers/rifa.controller";
import { rotas } from "@/lib/routes";
import { Botao, Icone, Selo } from "@/views/ui";
import { RifaCard } from "@/views/rifas/RifaCard";
import estilos from "./Home.module.css";

interface HomeProps {
  destaques: RifaCardVM[];
  recentes: RifaCardVM[];
}

const passos = [
  { icone: "ticket", titulo: "Escolha sua rifa", texto: "Selecione o prêmio e a quantidade de cotas." },
  { icone: "raio", titulo: "Pague no Pix", texto: "Confirmação na hora, cotas reservadas em segundos." },
  { icone: "trofeu", titulo: "Concorra", texto: "Sorteio pela Loteria Federal, com total transparência." },
] as const;

export function Home({ destaques, recentes }: HomeProps) {
  return (
    <div className={estilos.pagina}>
      <section className={estilos.hero}>
        <div className={estilos.heroConteudo}>
          <Selo tom="destaque">★ Prêmios reais, sorteio transparente</Selo>
          <h1 className={estilos.heroTitulo}>
            Concorra a prêmios incríveis a partir de <span>R$ 0,25</span> a cota
          </h1>
          <p className={estilos.heroTexto}>
            Carros, motos, eletrônicos e dinheiro no Pix. Escolha suas cotas e boa sorte —
            o sorteio é pela Loteria Federal.
          </p>
          <div className={estilos.heroAcoes}>
            <Botao href={rotas.rifas} tamanho="lg">
              Ver rifas
            </Botao>
            <Botao href={rotas.ganhadores} variante="fantasma" tamanho="lg">
              Últimos ganhadores
            </Botao>
          </div>
        </div>
      </section>

      {destaques.length > 0 && (
        <section className={estilos.secao}>
          <header className={estilos.secaoCabecalho}>
            <h2 className={estilos.secaoTitulo}>Em destaque</h2>
            <Botao href={rotas.rifas} variante="fantasma">
              Ver todas <Icone nome="chevronDireita" tamanho={16} />
            </Botao>
          </header>
          <div className={estilos.grade}>
            {destaques.map((r) => (
              <RifaCard key={r.slug} rifa={r} />
            ))}
          </div>
        </section>
      )}

      <section className={estilos.comoFunciona}>
        <h2 className={estilos.secaoTitulo}>Como funciona</h2>
        <div className={estilos.passos}>
          {passos.map((p, i) => (
            <div key={p.titulo} className={estilos.passo}>
              <span className={estilos.passoNumero}>{i + 1}</span>
              <span className={estilos.passoIcone}>
                <Icone nome={p.icone} tamanho={24} />
              </span>
              <h3 className={estilos.passoTitulo}>{p.titulo}</h3>
              <p className={estilos.passoTexto}>{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {recentes.length > 0 && (
        <section className={estilos.secao}>
          <header className={estilos.secaoCabecalho}>
            <h2 className={estilos.secaoTitulo}>Rifas abertas</h2>
          </header>
          <div className={estilos.grade}>
            {recentes.map((r) => (
              <RifaCard key={r.slug} rifa={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
