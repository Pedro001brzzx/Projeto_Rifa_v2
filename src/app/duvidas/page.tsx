import type { Metadata } from "next";
import { EmBreve } from "@/views/comum/EmBreve";

export const metadata: Metadata = { title: "Dúvidas" };

export default function PaginaDuvidas() {
  return (
    <EmBreve
      titulo="Dúvidas frequentes"
      descricao="Estamos montando a central de ajuda. Volte em breve."
    />
  );
}
