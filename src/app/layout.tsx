import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

// Manrope: textos e menus · Fraunces: títulos (serifada, dá o tom "corporativo premium")
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "NZD Contabilidade | Consultoria Contábil Especializada",
  description: "A NZD Contabilidade é especializada em contabilidade consultiva, auxiliando no crescimento sustentável da sua empresa. Serviços fiscais, societários e de gestão.",
  keywords: "contabilidade, contabilidade consultiva, nzd contabilidade, serviços contábeis, gestão financeira, reforma tributária, volta redonda",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased bg-white text-tinta flex flex-col min-h-screen">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
