import type { Metadata } from "next";
import { carregarPerfil } from "@/controllers/perfil.controller";
import { Perfil } from "@/views/perfil/Perfil";

export const metadata: Metadata = { title: "Meu perfil" };

export default async function PaginaPerfil() {
  const perfil = await carregarPerfil();
  return <Perfil perfil={perfil} />;
}
