import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Cabecalho } from "@/views/layout/Cabecalho";
import { Rodape } from "@/views/layout/Rodape";

const inter = Inter({
  subsets: ["latin"],
  variable: "--fonte-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bala Premiações — Rifas online",
    template: "%s · Bala Premiações",
  },
  description:
    "Rifas online com sorteio pela Loteria Federal. Concorra a carros, motos, eletrônicos e dinheiro no Pix a partir de R$ 0,25 a cota.",
  openGraph: {
    title: "Bala Premiações — Rifas online",
    description:
      "Concorra a prêmios incríveis a partir de R$ 0,25 a cota. Sorteio pela Loteria Federal.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>
        <Cabecalho />
        <main>{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
