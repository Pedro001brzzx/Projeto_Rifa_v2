import type { Metadata } from "next";
import { listarRifas } from "@/controllers/rifa.controller";
import { ehCategoria } from "@/lib/labels";
import { ListaRifas } from "@/views/rifas/ListaRifas";

export const metadata: Metadata = { title: "Rifas" };

export default async function PaginaRifas({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const filtro = ehCategoria(categoria) ? categoria : undefined;
  const rifas = await listarRifas(filtro);

  return <ListaRifas rifas={rifas} categoria={filtro} />;
}
