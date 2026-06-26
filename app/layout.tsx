import type { Metadata } from "next";
import localFont from "next/font/local";
import { ScrollBehaviorManager } from "@/app/components/ScrollBehaviorManager";
import { Footer } from "@/app/features/layout/components/Footer";
import { Header } from "@/app/features/layout/components/Header";
import "./globals.css";

const bodyFont = localFont({
  src: [
    {
      path: "./fonts/montserrat-light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-light-italic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "./fonts/montserrat-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/montserrat-medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-medium-italic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "./fonts/montserrat-semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/montserrat-semibold-italic.ttf",
      weight: "600",
      style: "italic",
    },
    {
      path: "./fonts/montserrat-bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

const traditionalDisplayFont = localFont({
  src: "./fonts/lobster-regular.ttf",
  variable: "--font-traditional-display",
  display: "swap",
});

const premiumDisplayFont = localFont({
  src: "./fonts/aubrey-regular.ttf",
  variable: "--font-premium-display",
  display: "swap",
});

const premiumAccentFont = localFont({
  src: "./fonts/vladimir-script-regular.ttf",
  variable: "--font-premium-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Helmar's Industry | Cacao Nicaraguense",
  description: "Cacao nicaraguense de alta calidad: productos artesanales de Helmar's Industry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bodyFont.variable} ${traditionalDisplayFont.variable} ${premiumDisplayFont.variable} ${premiumAccentFont.variable} h-full antialiased`}
    >
      <body className="page-shell min-h-full flex flex-col">
        <ScrollBehaviorManager />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
