import type { Metadata } from "next";
import { minhasParticipacoes } from "@/controllers/participacao.controller";
import { MinhasParticipacoes } from "@/views/participacoes/MinhasParticipacoes";

export const metadata: Metadata = { title: "Minhas participações" };

export default async function PaginaParticipacoes() {
  const itens = await minhasParticipacoes();
  return <MinhasParticipacoes itens={itens} />;
}
