import type { Metadata } from "next";
import { Cadastro } from "@/views/auth/Cadastro";

export const metadata: Metadata = { title: "Criar conta" };

export default function PaginaCadastro() {
  return <Cadastro />;
}
