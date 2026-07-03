import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eter-mx.com"),
  title: "ETER — El SaaS médico para clínicas y consultorios",
  description:
    "ETER digitaliza el expediente clínico, ordena tu agenda y agenda citas por WhatsApp con un asistente de IA. Hecho para médicos y clínicas.",
  keywords: [
    "software médico",
    "expediente clínico digital",
    "agenda médica",
    "citas por WhatsApp",
    "SaaS para clínicas",
    "inteligencia artificial médica",
  ],
  openGraph: {
    title: "ETER — El SaaS médico para clínicas y consultorios",
    description:
      "Expediente digital, agenda inteligente y un asistente de IA que agenda citas por WhatsApp.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
