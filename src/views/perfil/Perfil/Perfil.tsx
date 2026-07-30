"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PerfilVM } from "@/controllers/perfil.controller";
import { rotas } from "@/lib/routes";
import { Botao, Campo, Icone } from "@/views/ui";
import estilos from "./Perfil.module.css";

export function Perfil({ perfil }: { perfil: PerfilVM }) {
  const [editando, setEditando] = useState(false);

  const estatisticas = [
    { icone: "ticket", valor: perfil.totalParticipacoes, rotulo: "Participações" },
    { icone: "raio", valor: perfil.totalCotas, rotulo: "Cotas compradas" },
    { icone: "trofeu", valor: perfil.totalInvestidoFormatado, rotulo: "Total investido" },
  ] as const;

  return (
    <div className={estilos.pagina}>
      <header className={estilos.topo}>
        <div className={estilos.avatarWrap}>
          <Image
            src={perfil.avatarUrl}
            alt={perfil.nome}
            fill
            sizes="88px"
            className={estilos.avatar}
          />
        </div>
        <div className={estilos.identidade}>
          <h1 className={estilos.nome}>{perfil.nome}</h1>
          <p className={estilos.membro}>Membro desde {perfil.membroDesdeFormatado}</p>
        </div>
        <Botao variante="fantasma" onClick={() => setEditando((v) => !v)}>
          {editando ? "Cancelar" : "Editar"}
        </Botao>
      </header>

      <section className={estilos.estatisticas}>
        {estatisticas.map((e) => (
          <div key={e.rotulo} className={estilos.estatistica}>
            <span className={estilos.estatIcone}>
              <Icone nome={e.icone} tamanho={20} />
            </span>
            <strong className={estilos.estatValor}>{e.valor}</strong>
            <span className={estilos.estatRotulo}>{e.rotulo}</span>
          </div>
        ))}
      </section>

      <section className={estilos.dados}>
        <h2 className={estilos.dadosTitulo}>Dados da conta</h2>
        <div className={estilos.grade}>
          <Campo rotulo="Nome completo" defaultValue={perfil.nome} disabled={!editando} readOnly={!editando} />
          <Campo rotulo="E-mail" defaultValue={perfil.email} disabled={!editando} readOnly={!editando} />
          <Campo rotulo="Telefone" defaultValue={perfil.telefone} mascara="telefone" disabled={!editando} readOnly={!editando} />
          <Campo rotulo="CPF" defaultValue={perfil.cpf} disabled readOnly />
        </div>
        {editando && (
          <div className={estilos.acoes}>
            <Botao onClick={() => setEditando(false)}>Salvar alterações</Botao>
          </div>
        )}
      </section>

      <Link href={rotas.minhasParticipacoes} className={estilos.atalho}>
        <span>
          <Icone nome="ticket" tamanho={18} /> Minhas participações
        </span>
        <Icone nome="chevronDireita" tamanho={18} />
      </Link>
    </div>
  );
}
