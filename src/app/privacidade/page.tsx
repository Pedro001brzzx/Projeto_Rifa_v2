import type { Metadata } from "next";
import { EmBreve } from "@/views/comum/EmBreve";

export const metadata: Metadata = { title: "Privacidade" };

export default function PaginaPrivacidade() {
  return (
    <EmBreve titulo="Política de privacidade" descricao="Documento em preparação." />
  );
}
