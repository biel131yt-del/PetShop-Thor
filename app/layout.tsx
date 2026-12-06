import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "Roupas, fantasias e acess\u00f3rios cheios de personalidade para c\u00e3es e gatos. Envio para todo o Brasil e retirada local combinada pelo WhatsApp.";

export const metadata: Metadata = {
  title: "Thor Pet Store | Moda e acess\u00f3rios para pets",
  description,
  applicationName: "Thor Pet Store",
  openGraph: {
    title: "Thor Pet Store | Moda e acess\u00f3rios para pets",
    description,
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/thor-pet-store-logo-clean.png", width: 1523, height: 964, alt: "Logo da Thor Pet Store" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f8f5",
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
