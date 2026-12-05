import type { Metadata } from "next";
import { Archivo, Commissioner, Spline_Sans_Mono } from "next/font/google";
import { preferenceScript } from "./components/layout/preferences";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });
const commissioner = Commissioner({ subsets: ["latin"], variable: "--font-commissioner" });
const spline = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-spline" });

export const metadata: Metadata = {
  title: "Pedro Lima — Desenvolvedor Full Stack",
  description: "Portfólio de Pedro Lima, desenvolvedor web full stack e analista de suporte de TI. Conheça seus projetos, tecnologias e trajetória.",
  openGraph: {
    title: "Pedro Lima — Desenvolvedor Full Stack",
    description: "Projetos web, stack técnica e trajetória em tecnologia.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${commissioner.variable} ${spline.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
