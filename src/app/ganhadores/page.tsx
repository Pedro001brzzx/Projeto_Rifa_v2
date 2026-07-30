import type { Metadata } from "next";
import { EmBreve } from "@/views/comum/EmBreve";

export const metadata: Metadata = { title: "Ganhadores" };

export default function PaginaGanhadores() {
  return (
    <EmBreve
      titulo="Ganhadores"
      descricao="Em breve você verá aqui todos os sortudos e seus prêmios."
    />
  );
}
