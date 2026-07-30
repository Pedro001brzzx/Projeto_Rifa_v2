"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { rotas } from "@/lib/routes";
import { Botao, Icone } from "@/views/ui";
import estilos from "./Cabecalho.module.css";

const navItems = [
  { href: rotas.rifas, texto: "Rifas" },
  { href: rotas.ranking, texto: "Ranking" },
  { href: rotas.ganhadores, texto: "Ganhadores" },
  { href: rotas.duvidas, texto: "Dúvidas" },
];

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();
  const fechar = () => setAberto(false);

  return (
    <header className={estilos.cabecalho}>
      <div className={estilos.interno}>
        <Link href={rotas.home} className={estilos.marca} onClick={fechar}>
          <span className={estilos.marcaIcone}>
            <Icone nome="raio" tamanho={18} />
          </span>
          Bala Premiações
        </Link>

        <nav className={`${estilos.nav} ${aberto ? estilos.navAberta : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={fechar}
              className={`${estilos.link} ${
                pathname.startsWith(item.href) ? estilos.linkAtivo : ""
              }`}
            >
              {item.texto}
            </Link>
          ))}
          <div className={estilos.acoesMobile}>
            <Botao href={rotas.login} variante="fantasma" larguraTotal>
              Entrar
            </Botao>
            <Botao href={rotas.cadastro} larguraTotal>
              Criar conta
            </Botao>
          </div>
        </nav>

        <div className={estilos.acoes}>
          <Link href={rotas.perfil} className={estilos.iconeLink} aria-label="Meu perfil">
            <Icone nome="usuario" />
          </Link>
          <Botao href={rotas.login} variante="fantasma">
            Entrar
          </Botao>
          <Botao href={rotas.cadastro}>Criar conta</Botao>
        </div>

        <button
          type="button"
          className={estilos.botaoMenu}
          onClick={() => setAberto((v) => !v)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
        >
          <Icone nome={aberto ? "fechar" : "menu"} tamanho={24} />
        </button>
      </div>
    </header>
  );
}
