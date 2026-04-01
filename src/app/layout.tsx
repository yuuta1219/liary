import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Liary",
  description: "Your lies, beautifully managed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#080808]/80 backdrop-blur-xl border-b border-white/[0.04]">
          <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
            <Link href="/" className="font-[var(--font-playfair)] font-display text-lg tracking-wide text-white">
              Liary
            </Link>
            <div className="flex items-center gap-10 text-[11px] tracking-[0.12em] uppercase">
              <Link href="/lies" className="text-white/40 hover:text-[#c8b88a] transition-colors duration-500">
                Records
              </Link>
              <Link href="/dashboard" className="text-white/40 hover:text-[#c8b88a] transition-colors duration-500">
                Dashboard
              </Link>
              <Link
                href="/lies/new"
                className="text-[#080808] bg-[#c8b88a] px-5 py-2 tracking-[0.15em] hover:bg-[#d4c89a] transition-all duration-300"
              >
                New Lie
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
