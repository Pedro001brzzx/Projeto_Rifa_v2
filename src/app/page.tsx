import { listarRifas, rifasDestaque } from "@/controllers/rifa.controller";
import { Home } from "@/views/home/Home";

export default async function PaginaHome() {
  const [destaques, todas] = await Promise.all([rifasDestaque(), listarRifas()]);
  const recentes = todas.filter((r) => r.status === "ativa" && !r.destaque).slice(0, 3);

  return <Home destaques={destaques} recentes={recentes} />;
}
