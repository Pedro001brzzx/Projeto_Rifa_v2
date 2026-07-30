import type { Metadata } from "next";
import { EmBreve } from "@/views/comum/EmBreve";

export const metadata: Metadata = { title: "Contato" };

export default function PaginaContato() {
  return (
    <EmBreve
      titulo="Fale conosco"
      descricao="Nossos canais de atendimento aparecerão aqui em breve."
    />
  );
}
