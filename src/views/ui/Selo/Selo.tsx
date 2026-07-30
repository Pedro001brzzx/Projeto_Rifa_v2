import type { ReactNode } from "react";
import estilos from "./Selo.module.css";

type Tom = "neutro" | "sucesso" | "aviso" | "destaque" | "primario";

interface SeloProps {
  children: ReactNode;
  tom?: Tom;
}

export function Selo({ children, tom = "neutro" }: SeloProps) {
  return <span className={`${estilos.selo} ${estilos[tom]}`}>{children}</span>;
}
