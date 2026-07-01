import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { COMPANY } from "@/lib/company";

const TITLE = "Karv Solutions — Healthcare · Marketing · Astrology · Education · Hospitality · Tech";
const DESCRIPTION =
  "Karv Solutions — specialist teams in healthcare, marketing, astrology, education, hospitality and technology, each led by people who do only this and hold their work to a standard you can feel.";
const SITE_URL = "https://karvsolutions.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Karv Solutions",
  },
  description: DESCRIPTION,
  keywords: [
    "Karv Solutions",
    "healthcare Pune",
    "digital marketing",
    "Vedic astrology",
    "tuition Pune",
    "day care Pune",
    "software development",
    "AI agents",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: COMPANY.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F5FC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Fontshare: Clash Display (display), Boska (editorial serif), General Sans (body). */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=boska@400,500,600&f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh antialiased">
        <div className="ambient" aria-hidden />
        <div className="grain animate-grain" aria-hidden />
        <div className="relative z-10 flex min-h-dvh flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
