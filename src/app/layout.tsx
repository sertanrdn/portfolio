import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "Sertan Erdogan | Full-Stack Developer";
const siteDescription =
  "Sertan Erdogan, a biomedical engineer turned full-stack developer. I build web apps with TypeScript, React, Next.js and Python.";

export const metadata: Metadata = {
  // Base for all relative URLs below (e.g. the preview image).
  metadataBase: new URL("https://sertanerdogan.me"),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: "/favicon.png",
  },
  // Link preview on LinkedIn, Slack, WhatsApp, etc.
  // The image comes from app/opengraph-image.tsx (Next.js adds it automatically).
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Sertan Erdogan",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  // Large preview card on X/Twitter (uses the same Open Graph image).
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

// Runs in the browser before the page is painted, so dark-mode visitors never
// see a flash of the light theme. Uses the saved choice, otherwise the OS setting.
const themeScript = `
(() => {
  try {
    let theme = localStorage.getItem("theme");
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
  } catch {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: the theme script changes <html>'s class, and
    // browser extensions (e.g. Grammarly) add attributes to <body>. It only
    // ignores attribute differences on these two tags, not on their children.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg text-text transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
