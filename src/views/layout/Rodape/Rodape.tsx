import Link from "next/link";
import { rotas } from "@/lib/routes";
import { Icone } from "@/views/ui";
import estilos from "./Rodape.module.css";

const colunas = [
  {
    titulo: "Plataforma",
    links: [
      { href: rotas.rifas, texto: "Rifas ativas" },
      { href: rotas.ranking, texto: "Ranking" },
      { href: rotas.ganhadores, texto: "Ganhadores" },
    ],
  },
  {
    titulo: "Ajuda",
    links: [
      { href: rotas.duvidas, texto: "Dúvidas frequentes" },
      { href: rotas.contato, texto: "Fale conosco" },
    ],
  },
  {
    titulo: "Legal",
    links: [
      { href: rotas.termos, texto: "Termos de uso" },
      { href: rotas.privacidade, texto: "Privacidade" },
    ],
  },
];

export function Rodape() {
  return (
    <footer className={estilos.rodape}>
      <div className={estilos.interno}>
        <div className={estilos.marcaBloco}>
          <Link href={rotas.home} className={estilos.marca}>
            <span className={estilos.marcaIcone}>
              <Icone nome="raio" tamanho={18} />
            </span>
            Bala Premiações
          </Link>
          <p className={estilos.descricao}>
            Rifas online com sorteio pela Loteria Federal. Jogue com responsabilidade.
          </p>
          <div className={estilos.redes}>
            <a href="#" aria-label="Instagram" className={estilos.rede}>
              <Icone nome="instagram" />
            </a>
            <a href="#" aria-label="WhatsApp" className={estilos.rede}>
              <Icone nome="whatsapp" />
            </a>
          </div>
        </div>

        {colunas.map((coluna) => (
          <nav key={coluna.titulo} className={estilos.coluna}>
            <h3 className={estilos.colunaTitulo}>{coluna.titulo}</h3>
            {coluna.links.map((l) => (
              <Link key={l.href} href={l.href} className={estilos.link}>
                {l.texto}
              </Link>
            ))}
          </nav>
        ))}
      </div>

      <div className={estilos.base}>
        <span>© {new Date().getFullYear()} Bala Premiações. Todos os direitos reservados.</span>
        <span>Proibido para menores de 18 anos.</span>
      </div>
    </footer>
  );
}
