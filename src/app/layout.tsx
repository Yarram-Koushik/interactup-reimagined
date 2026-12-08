import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InteractUp — Free Indian Student Leadership, Speaking & Case Community",
  description:
    "100% free Indian student community for impromptu public speaking, case-solving, leadership, and emotional wellness. 5,000+ members across 45+ colleges.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <div className="grain-overlay" aria-hidden="true" />
        <a
          href="#hero"
          className="fixed -top-16 left-4 z-50 rounded-md bg-[#7b61ff] px-3.5 py-2 text-xs font-medium text-white transition-all focus:top-4 focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
