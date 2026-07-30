import type { Metadata } from "next";
import { Login } from "@/views/auth/Login";

export const metadata: Metadata = { title: "Entrar" };

export default function PaginaLogin() {
  return <Login />;
}
