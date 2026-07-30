"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/controllers/auth.controller";
import { estadoInicial } from "@/controllers/auth.types";
import { rotas } from "@/lib/routes";
import { Botao, Campo, Icone } from "@/views/ui";
import estilos from "./Login.module.css";

export function Login() {
  const [estado, acao, pendente] = useActionState(loginAction, estadoInicial);

  return (
    <div className={estilos.pagina}>
      <div className={estilos.cartao}>
        <span className={estilos.marcaIcone}>
          <Icone nome="raio" tamanho={22} />
        </span>
        <h1 className={estilos.titulo}>Entrar na sua conta</h1>
        <p className={estilos.subtitulo}>Bem-vindo de volta! Boa sorte nas próximas.</p>

        {estado.mensagem && <p className={estilos.alerta}>{estado.mensagem}</p>}

        <form action={acao} className={estilos.form} noValidate>
          <Campo
            rotulo="E-mail"
            name="email"
            type="email"
            placeholder="voce@email.com"
            autoComplete="email"
            erro={estado.erros?.email}
          />
          <Campo
            rotulo="Senha"
            name="senha"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            erro={estado.erros?.senha}
          />
          <Botao larguraTotal tamanho="lg" type="submit" disabled={pendente}>
            {pendente ? "Entrando…" : "Entrar"}
          </Botao>
        </form>

        <p className={estilos.rodape}>
          Ainda não tem conta?{" "}
          <Link href={rotas.cadastro} className={estilos.link}>
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}
