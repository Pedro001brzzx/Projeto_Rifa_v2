import estilos from "./BarraProgresso.module.css";

interface BarraProgressoProps {
  /** 0..100. */
  percent: number;
  rotulo?: string;
}

export function BarraProgresso({ percent, rotulo }: BarraProgressoProps) {
  const largura = Math.min(100, Math.max(0, percent));
  return (
    <div className={estilos.wrapper}>
      <div
        className={estilos.trilho}
        role="progressbar"
        aria-valuenow={largura}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={rotulo ?? "Progresso de cotas"}
      >
        <div className={estilos.preenchimento} style={{ width: `${largura}%` }} />
      </div>
      {rotulo && <span className={estilos.rotulo}>{rotulo}</span>}
    </div>
  );
}
