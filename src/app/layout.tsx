import type { Metadata } from "next";
import { Fuzzy_Bubbles } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const fuzzy_bubbles = Fuzzy_Bubbles({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-fuzzy-bubbles",
});

export const metadata: Metadata = {
  title: "Daily Math Adventures!",
  description: "A fun way to practice math every day.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fuzzy_bubbles.variable}>
      <body className="bg-background">
        <header className="bg-white/80 p-4 text-center shadow-md backdrop-blur-sm">
          <nav className="flex items-center justify-center gap-8 font-bold text-slate-700">
            <Link href="/" className="text-lg transition hover:text-sky-600">
              Daily Problem
            </Link>
            <Link
              href="/practice"
              className="text-lg transition hover:text-sky-600"
            >
              Practice Worksheet
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
