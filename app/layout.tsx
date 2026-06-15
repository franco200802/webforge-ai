import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WebForge AI — Crea landing pages con inteligencia artificial",
  description:
    "Crea landing pages profesionales en minutos. Completa un formulario, la IA genera tu sitio web completo con textos de marketing, diseño y SEO.",
  keywords: ["landing page", "IA", "crear web", "generador de páginas", "SaaS"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="es" suppressHydrationWarning>
        <body className={inter.className}>
          {children}
          <Toaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
