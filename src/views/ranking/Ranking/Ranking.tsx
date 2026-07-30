import Image from "next/image";
import type { RankingVM } from "@/controllers/ranking.controller";
import { Icone } from "@/views/ui";
import { SeletorPeriodo } from "@/views/ranking/SeletorPeriodo";
import estilos from "./Ranking.module.css";

const medalhaClasse = {
  ouro: estilos.ouro,
  prata: estilos.prata,
  bronze: estilos.bronze,
} as const;

export function Ranking({ ranking }: { ranking: RankingVM }) {
  return (
    <div className={estilos.pagina}>
      <header className={estilos.cabecalho}>
        <div>
          <h1 className={estilos.titulo}>
            <Icone nome="trofeu" tamanho={26} /> Ranking de participantes
          </h1>
          <p className={estilos.subtitulo}>
            Quem mais comprou cotas — {ranking.periodoLabel.toLowerCase()}.
          </p>
        </div>
        <SeletorPeriodo ativo={ranking.periodo} />
      </header>

      <ol className={estilos.lista}>
        {ranking.itens.map((item) => (
          <li
            key={item.posicao}
            className={`${estilos.item} ${item.ehUsuarioAtual ? estilos.eu : ""}`}
          >
            <span
              className={`${estilos.posicao} ${
                item.medalha ? medalhaClasse[item.medalha] : ""
              }`}
            >
              {item.medalha ? "★" : item.posicaoLabel}
            </span>

            <div className={estilos.avatarWrap}>
              <Image
                src={item.avatarUrl}
                alt={item.nome}
                fill
                sizes="44px"
                className={estilos.avatar}
              />
            </div>

            <div className={estilos.dados}>
              <span className={estilos.nome}>
                {item.nome}
                {item.ehUsuarioAtual && <span className={estilos.tagVoce}>você</span>}
              </span>
              <span className={estilos.cotas}>{item.cotasFormatado}</span>
            </div>

            <span className={estilos.premios}>{item.premiosFormatado}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
