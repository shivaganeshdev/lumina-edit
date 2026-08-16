import type { Metadata } from "next";
import { Manrope, Inter_Tight } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: "Lumina Edit | Modern Indian Heritage",
  description: "Minimalist Indian wear designed for the discerning global aesthetic. Handwoven by master artisans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="app-root" className={`${manrope.variable} ${interTight.variable} font-sans`}>
        <div className="font-sans bg-brand-dark text-text-dark overflow-x-hidden min-h-screen flex flex-col w-full relative">
          {children}
        </div>
      </body>
    </html>
  );
}
