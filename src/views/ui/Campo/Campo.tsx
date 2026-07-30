"use client";

import { useId, useState, type InputHTMLAttributes } from "react";
import { mascaraCpf, mascaraTelefone } from "@/lib/masks";
import estilos from "./Campo.module.css";

type TipoMascara = "cpf" | "telefone";

interface CampoProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  rotulo: string;
  erro?: string;
  mascara?: TipoMascara;
}

const mascaras: Record<TipoMascara, (v: string) => string> = {
  cpf: mascaraCpf,
  telefone: mascaraTelefone,
};

export function Campo({ rotulo, erro, mascara, defaultValue, ...rest }: CampoProps) {
  const id = useId();
  const [valor, setValor] = useState(String(defaultValue ?? ""));

  const aoDigitar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const bruto = e.target.value;
    setValor(mascara ? mascaras[mascara](bruto) : bruto);
  };

  return (
    <div className={estilos.campo}>
      <label htmlFor={id} className={estilos.rotulo}>
        {rotulo}
      </label>
      <input
        id={id}
        className={`${estilos.input} ${erro ? estilos.comErro : ""}`}
        value={valor}
        onChange={aoDigitar}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        {...rest}
      />
      {erro && (
        <span id={`${id}-erro`} className={estilos.mensagemErro}>
          {erro}
        </span>
      )}
    </div>
  );
}
