import Image from "next/image";
import Link from "next/link";
import type { ParticipacaoVM } from "@/controllers/participacao.controller";
import type { StatusParticipacao } from "@/models/types";
import { rotas } from "@/lib/routes";
import { Botao, Selo } from "@/views/ui";
import estilos from "./MinhasParticipacoes.module.css";

function tom(status: StatusParticipacao) {
  switch (status) {
    case "confirmada":
      return "sucesso" as const;
    case "premiada":
      return "destaque" as const;
    case "aguardando_pagamento":
      return "aviso" as const;
    default:
      return "neutro" as const;
  }
}

export function MinhasParticipacoes({ itens }: { itens: ParticipacaoVM[] }) {
  return (
    <div className={estilos.pagina}>
      <header className={estilos.cabecalho}>
        <h1 className={estilos.titulo}>Minhas participações</h1>
        <p className={estilos.subtitulo}>Acompanhe suas cotas e resultados.</p>
      </header>

      {itens.length === 0 ? (
        <div className={estilos.vazio}>
          <p>Você ainda não participou de nenhuma rifa.</p>
          <Botao href={rotas.rifas}>Ver rifas</Botao>
        </div>
      ) : (
        <ul className={estilos.lista}>
          {itens.map((p) => (
            <li key={p.id} className={estilos.item}>
              <div className={estilos.imagemWrap}>
                {p.rifaImagem && (
                  <Image
                    src={p.rifaImagem}
                    alt={p.rifaTitulo}
                    fill
                    sizes="120px"
                    className={estilos.imagem}
                  />
                )}
              </div>

              <div className={estilos.info}>
                <div className={estilos.linhaTopo}>
                  <h2 className={estilos.rifaTitulo}>{p.rifaTitulo}</h2>
                  <Selo tom={tom(p.status)}>{p.statusLabel}</Selo>
                </div>
                <p className={estilos.meta}>
                  {p.quantidadeCotasFormatado} • {p.valorTotalFormatado} • {p.dataCompraFormatada}
                </p>
                <div className={estilos.cotas}>
                  {p.cotas.map((c) => (
                    <span key={c} className={estilos.cota}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {p.rifaSlug && (
                <Link href={rotas.rifa(p.rifaSlug)} className={estilos.verRifa}>
                  Ver rifa
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
