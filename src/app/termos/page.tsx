import type { Metadata } from "next";
import { EmBreve } from "@/views/comum/EmBreve";

export const metadata: Metadata = { title: "Termos de uso" };

export default function PaginaTermos() {
  return <EmBreve titulo="Termos de uso" descricao="Documento em preparação." />;
}
