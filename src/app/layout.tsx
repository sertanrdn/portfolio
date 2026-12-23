import type { Metadata } from "next";
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import MotionProvider from "../components/MotionProvider";

// next/font downloads the fonts at build time and serves them from our own
// domain (no request to Google), and prevents layout shift while they load.
// The CSS variables are connected to Tailwind classes in globals.css.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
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
  // Favicon: app/icon.svg and app/apple-icon.tsx (Next.js adds them automatically).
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

// Dark is the default: <html> already has the "dark" class in the server HTML
// (see below). This script runs before the page is painted and only switches
// to light if the visitor chose light before (saved in localStorage).
// The OS setting is ignored on purpose: a first visit is always dark.
const themeScript = `
(() => {
  try {
    if (localStorage.getItem("theme") === "light") {
      document.documentElement.classList.remove("dark");
    }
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
    //
    // The font variables go on <html> (not <body>), because Tailwind's font
    // tokens in globals.css are defined on <html> and must be able to read them.
    // "dark" is the default theme; the theme script removes it if needed.
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased bg-bg text-text transition-colors duration-300"
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
