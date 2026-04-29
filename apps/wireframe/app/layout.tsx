import type { Metadata } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cabinet = localFont({
  src: "./fonts/CabinetGrotesk-Variable.ttf",
  variable: "--font-cabinet",
  display: "swap",
  weight: "100 900",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "mcharge — wireframe board",
  description:
    "mcharge — AI-assisted discharge summary drafts from photos of handwritten case sheets. Wireframe board.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cabinet.variable} ${jetbrains.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
