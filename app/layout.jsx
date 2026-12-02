import "./globals.css";
import Script from "next/script";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { pessoa, subtituloHero } from "@/data/site";
import Brilho from "@/components/Brilho";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fonte-display", display: "swap" });
const texto = Inter({ subsets: ["latin"], variable: "--fonte-texto", display: "swap" });

export const metadata = {
  title: `${pessoa.nome} · ${pessoa.titulo}`,
  description: subtituloHero,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable}`} suppressHydrationWarning>
      <body>
        {/* Marca que o JavaScript está ligado: só então os blocos começam escondidos para aparecer ao rolar. */}
        <Script id="marca-js" strategy="beforeInteractive">{"document.documentElement.classList.add('js')"}</Script>
        <Brilho />
        {children}
      </body>
    </html>
  );
}
