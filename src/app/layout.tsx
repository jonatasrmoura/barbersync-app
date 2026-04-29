import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "BarberSync | Agendamento Online de Alta Performance",
  description:
    "Reserve seu horário na melhor rede de barbearias. Rápido, prático e sem filas.",
  keywords: [
    "barbearia",
    "agendamento online",
    "corte de cabelo",
    "barba",
    "BarberSync",
  ],
  authors: [{ name: "Vertex Software" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://barbersync.vertexsoftware.com.br",
    title: "BarberSync | Agendamento Online",
    description:
      "A experiência premium em cuidados masculinos, agora a um clique.",
    siteName: "BarberSync",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "BarberSync",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased`}
      >
        <div className="flex min-h-screen flex-col">{children}</div>
      </body>
    </html>
  );
}
