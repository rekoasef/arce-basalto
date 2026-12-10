import type { Metadata, Viewport } from "next";
import { Archivo, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { StillMode } from "@/components/still-mode";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  weight: "variable",
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  weight: "variable",
});

export const metadata: Metadata = {
  title: "Arce & Basalto · Arquitectura y construcción llave en mano",
  description:
    "Proyectamos y construimos casas y espacios de trabajo llave en mano. El mismo equipo que dibuja tu casa la dirige en obra, hasta la entrega de llaves. Sitio de demostración.",
};

export const viewport: Viewport = {
  themeColor: "#1d1c1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${serif.variable} ${archivo.variable}`}>
      <body className="min-h-screen bg-hormigon-900 font-body text-cal antialiased">
        <StillMode />
        {children}
      </body>
    </html>
  );
}
