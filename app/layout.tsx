import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./styles/globals.css";
import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-jb", display: "swap" });

const title = "Wahad Ahmed | Backend & Full-Stack Developer";
const description =
  "Backend & Full-Stack Developer and Team Lead from Lahore, Pakistan. Building scalable APIs and web apps with Node.js, NestJS, TypeScript, React and Next.js.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Wahad Ahmed", "Backend Developer", "Full-Stack Developer", "NestJS", "Node.js",
    "TypeScript", "Next.js", "React", "Lahore", "Pakistan", "Portfolio",
  ],
  openGraph: { title, description, type: "website" },
};

/* Sets the theme before first paint (no flash). Saved choice wins, then OS preference. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">{themeScript}</Script>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <ThemeToggle />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
