import type { SVGProps } from "react";

export type NomeIcone =
  | "menu"
  | "fechar"
  | "usuario"
  | "trofeu"
  | "ticket"
  | "busca"
  | "check"
  | "relogio"
  | "chevronDireita"
  | "chevronBaixo"
  | "estrela"
  | "whatsapp"
  | "instagram"
  | "cadeado"
  | "raio";

const paths: Record<NomeIcone, React.ReactNode> = {
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
  usuario: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  trofeu: (
    <>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
      <path d="M12 6v12" strokeDasharray="2 3" />
    </>
  ),
  busca: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </>
  ),
  check: <path d="M20 6L9 17l-5-5" />,
  relogio: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  chevronDireita: <path d="M9 6l6 6-6 6" />,
  chevronBaixo: <path d="M6 9l6 6 6-6" />,
  estrela: <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18.8 6.2 21.9l1.1-6.5L2.6 9.8l6.5-.9L12 3z" />,
  whatsapp: (
    <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.2A8 8 0 1 1 20 12zM9 9c0 4 3 7 7 7 .8 0 1.3-.7 1-1.4l-.6-1.2a1 1 0 0 0-1.2-.5l-1 .3a5 5 0 0 1-2.7-2.7l.3-1a1 1 0 0 0-.5-1.2l-1.2-.6C9.7 5.7 9 6.2 9 7v2z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </>
  ),
  cadeado: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  raio: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
};

interface IconeProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  nome: NomeIcone;
  tamanho?: number;
}

export function Icone({ nome, tamanho = 20, ...rest }: IconeProps) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[nome]}
    </svg>
  );
}
