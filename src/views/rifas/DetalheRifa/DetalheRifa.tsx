import type { DetalheRifaVM } from "@/controllers/rifa.controller";
import { BarraProgresso, Icone, Selo } from "@/views/ui";
import { GaleriaRifa } from "@/views/rifas/GaleriaRifa";
import { SeletorCotas } from "@/views/rifas/SeletorCotas";
import estilos from "./DetalheRifa.module.css";

export function DetalheRifa({ rifa }: { rifa: DetalheRifaVM }) {
  return (
    <article className={estilos.pagina}>
      <div className={estilos.grade}>
        <div className={estilos.coluna}>
          <GaleriaRifa imagens={rifa.imagens} titulo={rifa.titulo} />

          <section className={estilos.bloco}>
            <h2 className={estilos.blocoTitulo}>Sobre esta rifa</h2>
            <p className={estilos.descricao}>{rifa.descricao}</p>
          </section>
        </div>

        <aside className={estilos.aside}>
          <div className={estilos.cabecalho}>
            <div className={estilos.selos}>
              <Selo tom="primario">{rifa.categoriaLabel}</Selo>
              <Selo tom={rifa.status === "ativa" ? "sucesso" : "neutro"}>
                {rifa.statusLabel}
              </Selo>
            </div>
            <h1 className={estilos.titulo}>{rifa.titulo}</h1>
          </div>

          <div className={estilos.progressoBloco}>
            <BarraProgresso percent={rifa.progressoPercent} rotulo={rifa.progressoFormatado} />
            <div className={estilos.numeros}>
              <span>
                <strong>{rifa.cotasVendidasFormatado}</strong> vendidas
              </span>
              <span>
                <strong>{rifa.cotasRestantesFormatado}</strong> restantes
              </span>
            </div>
          </div>

          <ul className={estilos.infos}>
            <li>
              <Icone nome="trofeu" tamanho={18} />
              <span>{rifa.premio}</span>
            </li>
            <li>
              <Icone nome="relogio" tamanho={18} />
              <span>Sorteio em {rifa.dataSorteioFormatada}</span>
            </li>
            <li>
              <Icone nome="ticket" tamanho={18} />
              <span>{rifa.referenciaSorteio}</span>
            </li>
          </ul>

          <SeletorCotas
            precoPorCotaCentavos={rifa.precoPorCotaCentavos}
            precoPorCotaFormatado={rifa.precoPorCotaFormatado}
            desabilitado={rifa.encerrada}
          />
        </aside>
      </div>
    </article>
  );
}
