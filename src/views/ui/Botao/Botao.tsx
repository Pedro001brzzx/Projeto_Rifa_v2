import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import estilos from "./Botao.module.css";

type Variante = "primario" | "secundario" | "fantasma";
type Tamanho = "md" | "lg";

interface Base {
  variante?: Variante;
  tamanho?: Tamanho;
  larguraTotal?: boolean;
  children: ReactNode;
}

interface BotaoComoLink extends Base {
  href: string;
}

type BotaoComoBotao = Base &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export type BotaoProps = BotaoComoLink | BotaoComoBotao;

function classes(variante: Variante, tamanho: Tamanho, larguraTotal?: boolean) {
  return [
    estilos.botao,
    estilos[variante],
    estilos[tamanho],
    larguraTotal ? estilos.larguraTotal : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function Botao(props: BotaoProps) {
  const {
    variante = "primario",
    tamanho = "md",
    larguraTotal,
    children,
  } = props;
  const cls = classes(variante, tamanho, larguraTotal);

  if ("href" in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }

  const { variante: _v, tamanho: _t, larguraTotal: _l, children: _c, ...rest } =
    props as BotaoComoBotao;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
