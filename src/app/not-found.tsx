import { EmBreve } from "@/views/comum/EmBreve";

export default function NaoEncontrado() {
  return (
    <EmBreve
      titulo="Página não encontrada"
      descricao="O endereço que você tentou acessar não existe ou foi removido."
    />
  );
}
