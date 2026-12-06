import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Luis Felipe Muñoz Valenzuela | Software & Integrations Engineer (ERP, Datos, IA)",
  description:
    "Portafolio profesional de Luis Felipe Muñoz Valenzuela: +10 años en integraciones multi-ERP (SAP B1, Odoo, QAD), Python, TypeScript, SQL Server, SAP HANA, PostgreSQL, normativa SII/DTE y automatización con IA/MCP.",
  keywords: [
    "Luis Felipe Muñoz Valenzuela",
    "Software Engineer",
    "Integraciones ERP",
    "SAP Business One",
    "Python",
    "FastAPI",
    "TypeScript",
    "SQL Server",
    "SAP HANA",
    "PostgreSQL",
    "SII",
    "DTE",
    "LCE",
    "MCP",
    "Red Hat RH124",
  ],
  authors: [{ name: "Luis Felipe Muñoz Valenzuela" }],
  openGraph: {
    title: "Luis Felipe Muñoz Valenzuela — Portafolio Técnico",
    description:
      "Integraciones Multi-ERP, Backend, Datos/SQL, Automatización e IA Aplicada.",
    url: "https://lfmvcm.github.io",
    siteName: "Luis Felipe Muñoz — Portafolio",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-teal-500/30 selection:text-teal-200">
        {children}
      </body>
    </html>
  );
}
