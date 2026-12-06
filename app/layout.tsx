import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thor Pet Store | Estilo e conforto para seu pet",
  description:
    "Roupas, acess�rios e novidades para c�es e gatos. Enviamos para todo o Brasil e voc� tamb�m pode retirar localmente.",
  applicationName: "Thor Pet Store",
  openGraph: {
    title: "Thor Pet Store | Estilo e conforto para seu pet",
    description: "Encontre roupas e acess�rios cheios de personalidade para o seu pet.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

