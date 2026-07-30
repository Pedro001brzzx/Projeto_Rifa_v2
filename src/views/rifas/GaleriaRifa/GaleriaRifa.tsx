"use client";

import { useState } from "react";
import Image from "next/image";
import estilos from "./GaleriaRifa.module.css";

interface GaleriaRifaProps {
  imagens: string[];
  titulo: string;
}

export function GaleriaRifa({ imagens, titulo }: GaleriaRifaProps) {
  const [ativa, setAtiva] = useState(0);
  const principal = imagens[ativa] ?? imagens[0];

  return (
    <div className={estilos.galeria}>
      <div className={estilos.principalWrap}>
        <Image
          src={principal}
          alt={titulo}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 620px"
          className={estilos.principal}
        />
      </div>

      {imagens.length > 1 && (
        <div className={estilos.miniaturas}>
          {imagens.map((img, i) => (
            <button
              key={img}
              type="button"
              className={`${estilos.miniatura} ${i === ativa ? estilos.miniaturaAtiva : ""}`}
              onClick={() => setAtiva(i)}
              aria-label={`Ver imagem ${i + 1}`}
            >
              <Image src={img} alt="" fill sizes="80px" className={estilos.miniaturaImg} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
