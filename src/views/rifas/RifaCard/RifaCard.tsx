import Image from "next/image";
import Link from "next/link";
import type { RifaCardVM } from "@/controllers/rifa.controller";
import { rotas } from "@/lib/routes";
import { BarraProgresso, Selo } from "@/views/ui";
import estilos from "./RifaCard.module.css";

function tomStatus(status: RifaCardVM["status"]) {
  if (status === "ativa") return "sucesso" as const;
  if (status === "em_breve") return "aviso" as const;
  return "neutro" as const;
}

export function RifaCard({ rifa }: { rifa: RifaCardVM }) {
  return (
    <Link href={rotas.rifa(rifa.slug)} className={estilos.card}>
      <div className={estilos.imagemWrap}>
        <Image
          src={rifa.imagem}
          alt={rifa.titulo}
          fill
          sizes="(max-width: 720px) 100vw, 360px"
          className={estilos.imagem}
        />
        <div className={estilos.selos}>
          <Selo tom={tomStatus(rifa.status)}>{rifa.statusLabel}</Selo>
          {rifa.destaque && <Selo tom="destaque">★ Destaque</Selo>}
        </div>
      </div>

      <div className={estilos.corpo}>
        <span className={estilos.categoria}>{rifa.categoriaLabel}</span>
        <h3 className={estilos.titulo}>{rifa.titulo}</h3>

        <BarraProgresso percent={rifa.progressoPercent} rotulo={rifa.progressoFormatado} />

        <div className={estilos.rodape}>
          <div>
            <span className={estilos.precoRotulo}>por cota</span>
            <span className={estilos.preco}>{rifa.precoPorCotaFormatado}</span>
          </div>
          <span className={estilos.cta}>Participar</span>
        </div>
      </div>
    </Link>
  );
}
