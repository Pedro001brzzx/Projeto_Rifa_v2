"use client";

import { useActionState } from "react";
import Link from "next/link";
import { cadastroAction } from "@/controllers/auth.controller";
import { estadoInicial } from "@/controllers/auth.types";
import { rotas } from "@/lib/routes";
import { Botao, Campo, Icone } from "@/views/ui";
import estilos from "./Cadastro.module.css";

export function Cadastro() {
  const [estado, acao, pendente] = useActionState(cadastroAction, estadoInicial);

  return (
    <div className={estilos.pagina}>
      <div className={estilos.cartao}>
        <span className={estilos.marcaIcone}>
          <Icone nome="raio" tamanho={22} />
        </span>
        <h1 className={estilos.titulo}>Criar sua conta</h1>
        <p className={estilos.subtitulo}>Leva menos de um minuto. É grátis.</p>

        {estado.mensagem && <p className={estilos.alerta}>{estado.mensagem}</p>}

        <form action={acao} className={estilos.form} noValidate>
          <Campo
            rotulo="Nome completo"
            name="nome"
            placeholder="Seu nome"
            autoComplete="name"
            erro={estado.erros?.nome}
          />
          <Campo
            rotulo="E-mail"
            name="email"
            type="email"
            placeholder="voce@email.com"
            autoComplete="email"
            erro={estado.erros?.email}
          />
          <div className={estilos.duplo}>
            <Campo
              rotulo="CPF"
              name="cpf"
              mascara="cpf"
              inputMode="numeric"
              placeholder="000.000.000-00"
              erro={estado.erros?.cpf}
            />
            <Campo
              rotulo="Telefone"
              name="telefone"
              mascara="telefone"
              inputMode="numeric"
              placeholder="(00) 00000-0000"
              erro={estado.erros?.telefone}
            />
          </div>
          <div className={estilos.duplo}>
            <Campo
              rotulo="Senha"
              name="senha"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              erro={estado.erros?.senha}
            />
            <Campo
              rotulo="Confirmar senha"
              name="confirmaSenha"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              erro={estado.erros?.confirmaSenha}
            />
          </div>
          <Botao larguraTotal tamanho="lg" type="submit" disabled={pendente}>
            {pendente ? "Criando…" : "Criar conta"}
          </Botao>
        </form>

        <p className={estilos.rodape}>
          Já tem conta?{" "}
          <Link href={rotas.login} className={estilos.link}>
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
