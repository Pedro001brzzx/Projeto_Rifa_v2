import type { Metadata } from "next";
import { carregarRanking } from "@/controllers/ranking.controller";
import { ehPeriodo } from "@/lib/labels";
import { Ranking } from "@/views/ranking/Ranking";

export const metadata: Metadata = { title: "Ranking" };

export default async function PaginaRanking({
  searchParams,
}: {
  searchParams: Promise<{ periodo?: string }>;
}) {
  const { periodo } = await searchParams;
  const ranking = await carregarRanking(ehPeriodo(periodo) ? periodo : "geral");

  return <Ranking ranking={ranking} />;
}
