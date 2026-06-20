import Navbar from "@/components/Navbar";
import "./globals.css";
import SmoothScroller from "@/components/SmoothScroller";
import LoaderWrapper from "@/components/LoaderWrapper";

import { Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata = {
  title: "Niladri Santra | Frontend Developer",
  description: "Portfolio of Niladri Santra | Frontend Developer from West Bengal, India. Building fast, animated, and thoughtfully crafted web experiences with React, Next.js & GSAP.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ background: "var(--color-bg)", color: "var(--color-ink)" }} suppressHydrationWarning>
        <LoaderWrapper />
        <Navbar />
        <SmoothScroller>{children}</SmoothScroller>
      </body>
    </html>
  );
}