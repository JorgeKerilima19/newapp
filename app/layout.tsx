import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AutoCare Cusco - Taller Mecánico Profesional",
  description:
    "Taller mecánico en Cusco. Reparación y mantenimiento de autos con profesionales calificados. Servicio de calidad y precios justos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
