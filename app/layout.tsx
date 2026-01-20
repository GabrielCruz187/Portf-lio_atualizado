import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Desenvolvedor Full Stack JavaScript | Portfólio",
  description:
    "Desenvolvedor Full Stack JavaScript e TypeScript. Especialista em React, Next.js, Node.js. Transformo ideias em aplicações reais, escaláveis e prontas para produção.",
  keywords: [
    "Full Stack",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Desenvolvedor",
    "Developer",
  ],
  authors: [{ name: "Desenvolvedor Full Stack" }],
  openGraph: {
    title: "Desenvolvedor Full Stack JavaScript | Portfólio",
    description:
      "Transformo ideias em aplicações reais, escaláveis e prontas para produção.",
    type: "website",
  },
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
