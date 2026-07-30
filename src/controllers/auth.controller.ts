"use server";

import { redirect } from "next/navigation";
import { rotas } from "@/lib/routes";
import { apenasDigitos } from "@/lib/masks";
import type { EstadoAuth } from "./auth.types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function texto(formData: FormData, campo: string): string {
  return (formData.get(campo)?.toString() ?? "").trim();
}

export async function loginAction(
  _prev: EstadoAuth,
  formData: FormData,
): Promise<EstadoAuth> {
  const email = texto(formData, "email");
  const senha = texto(formData, "senha");
  const erros: Record<string, string> = {};

  if (!EMAIL_RE.test(email)) erros.email = "Informe um e-mail válido.";
  if (senha.length < 6) erros.senha = "A senha deve ter ao menos 6 caracteres.";

  if (Object.keys(erros).length > 0) {
    return { ok: false, mensagem: "Confira os campos destacados.", erros };
  }

  // TODO: provedor de auth + sessão. Por ora apenas valida e segue.
  redirect(rotas.home);
}

export async function cadastroAction(
  _prev: EstadoAuth,
  formData: FormData,
): Promise<EstadoAuth> {
  const nome = texto(formData, "nome");
  const email = texto(formData, "email");
  const cpf = apenasDigitos(texto(formData, "cpf"));
  const telefone = apenasDigitos(texto(formData, "telefone"));
  const senha = texto(formData, "senha");
  const confirmaSenha = texto(formData, "confirmaSenha");
  const erros: Record<string, string> = {};

  if (nome.length < 3) erros.nome = "Informe seu nome completo.";
  if (!EMAIL_RE.test(email)) erros.email = "Informe um e-mail válido.";
  if (cpf.length !== 11) erros.cpf = "CPF incompleto.";
  if (telefone.length < 10) erros.telefone = "Telefone incompleto.";
  if (senha.length < 6) erros.senha = "A senha deve ter ao menos 6 caracteres.";
  if (senha !== confirmaSenha) erros.confirmaSenha = "As senhas não conferem.";

  if (Object.keys(erros).length > 0) {
    return { ok: false, mensagem: "Confira os campos destacados.", erros };
  }

  // TODO: persistir usuário + criar sessão.
  redirect(rotas.home);
}
