import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE_URL } from "@/lib/contato";

// Manrope: textos e menus · Fraunces: títulos (serifada, dá o tom "corporativo premium")
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const DESCRICAO =
  "Contabilidade consultiva em Volta Redonda/RJ, com atendimento em todo o Brasil: gestão contábil, assessoria fiscal, departamento pessoal, legalização, BPO financeiro, recuperação tributária e Reforma Tributária.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NZD Contabilidade | Contabilidade Consultiva em Volta Redonda/RJ",
    template: "%s | NZD Contabilidade",
  },
  description: DESCRICAO,
  applicationName: "NZD Contabilidade",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "NZD Contabilidade",
    title: "NZD Contabilidade | Contabilidade Consultiva",
    description: DESCRICAO,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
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
