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

export const metadata: Metadata = {
  title: "Sertan Erdogan | Full-Stack Web Developer",
  description: "Personal portfolio of Sertan Erdogan, a Full-Stack Web Developer specializing in React, TypeScript, Next.js, and Node.js.",
  icons: {
    icon: "/favicon.png", // <-- Add this line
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
