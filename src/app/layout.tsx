import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Source_Serif_4 } from "next/font/google";
import { Suspense } from "react";
import { InstallPrompt } from "@/components/install-prompt";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const ui = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

export const metadata: Metadata = {
  title: "The Principle-Centered Person",
  description: "Personal identity, family constitution, shared family way, and daily progress tracking — installable on phone and desktop.",
  applicationName: "Principle Life",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Principle Life",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${ui.variable} h-full antialiased`}>
      <head>
        <meta name="theme-color" content="#1f5c4d" />
      </head>
      <body className="min-h-full">
        <div className="site-shell">
          <Suspense fallback={<div className="site-header" />}>
            <SiteHeader />
          </Suspense>
          <main className="site-main">{children}</main>
          <footer className="site-footer">Character before success. Principles before circumstances. Integrity in every area of life.</footer>
        </div>
        <InstallPrompt />
      </body>
    </html>
  );
}
