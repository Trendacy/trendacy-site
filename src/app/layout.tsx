import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrendyHost from "@/components/TrendyHost";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Trendacy — Détecte les tendances avant qu'elles arrivent en France",
  description:
    "Trendy parcourt le monde, repère les formats qui explosent à l'étranger et te livre le mode d'emploi pour les reproduire en France — avant tout le monde.",
};

export const viewport: Viewport = {
  themeColor: "#160a1c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <TrendyHost />
      </body>
    </html>
  );
}
