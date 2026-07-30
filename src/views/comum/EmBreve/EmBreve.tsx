import { rotas } from "@/lib/routes";
import { Botao, Icone } from "@/views/ui";
import estilos from "./EmBreve.module.css";

interface EmBreveProps {
  titulo: string;
  descricao?: string;
}

export function EmBreve({ titulo, descricao }: EmBreveProps) {
  return (
    <div className={estilos.pagina}>
      <span className={estilos.icone}>
        <Icone nome="relogio" tamanho={32} />
      </span>
      <h1 className={estilos.titulo}>{titulo}</h1>
      <p className={estilos.texto}>
        {descricao ?? "Estamos preparando esta página. Volte em breve."}
      </p>
      <Botao href={rotas.home} variante="fantasma">
        Voltar ao início
      </Botao>
    </div>
  );
}
