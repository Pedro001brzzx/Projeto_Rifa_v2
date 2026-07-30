import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detalheRifa } from "@/controllers/rifa.controller";
import { DetalheRifa } from "@/views/rifas/DetalheRifa";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rifa = await detalheRifa(slug);
  if (!rifa) return { title: "Rifa não encontrada" };
  return {
    title: rifa.titulo,
    description: rifa.descricao,
  };
}

export default async function PaginaDetalheRifa({ params }: Props) {
  const { slug } = await params;
  const rifa = await detalheRifa(slug);
  if (!rifa) notFound();

  return <DetalheRifa rifa={rifa} />;
}
