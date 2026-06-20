import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

// Self-hosted variable fonts (no runtime call to Google's CDN — faster,
// works fully offline, and avoids sending EU visitors' IPs to Google,
// which matters for GDPR compliance on a Bulgarian business site).
// Source: google/fonts (OFL-1.1 licensed) — see app/fonts/*-OFL.txt.
const display = localFont({
  src: "./fonts/Unbounded-Variable.ttf",
  weight: "600 800",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/Inter-Variable.ttf",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kralevauto.bg"),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    template: `%s — ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  keywords: ["автомобили", "Кралев Ауто", "автокъща", "коли втора ръка", "Русе", "luxury cars Bulgaria"],
  openGraph: {
    title: siteConfig.brand.name,
    description: siteConfig.brand.description,
    locale: "bg_BG",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
