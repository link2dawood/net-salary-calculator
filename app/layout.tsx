import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { GoogleAnalytics } from "@/components/google-analytics";
import { WebApplicationSchema, FAQSchema, HowToSchema, OrganizationSchema } from "@/components/seo-schemas";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const heading = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Calcolo stipendio netto 2027 dalla RAL | Quanto Prendo Netto", template: "%s | Quanto Prendo Netto" },
  description: "Calcola gratis lo stipendio netto mensile 2027 dalla RAL: IRPEF, INPS, detrazioni e cuneo fiscale. Inserisci RAL e regione e vedi il netto in un minuto.",
  applicationName: "quantoprendonetto",
  metadataBase: new URL("https://quantoprendonetto.it"),
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  // AI/GEO/AEO Keywords - helps AI engines categorize content
  keywords: [
    "calcolo stipendio netto",
    "calcolo netto da lordo",
    "RAL stipendio netto",
    "IRPEF 2027",
    "aliquote IRPEF",
    "contributi INPS",
    "stipendio netto mensile",
    "cuneo fiscale 2027",
    "detrazioni lavoro dipendente",
    "calcolo busta paga",
    "simulatore stipendio",
    "netto da 30000 lordi"
  ],
  // Category for AI classification
  category: "Finance",
  // Creator/Publisher for E-E-A-T signals
  creator: "quantoprendonetto",
  publisher: "quantoprendonetto",
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "quantoprendonetto",
    title: "Calcola Stipendio Netto dalla RAL | IRPEF 2027 | quantoprendonetto",
    description: "Calcola lo stipendio netto dalla RAL con IRPEF 2027, INPS, detrazioni e cuneo fiscale.",
    url: "https://quantoprendonetto.it",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Calcolatore stipendio netto Italia 2027 - Da RAL a netto mensile" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calcola Stipendio Netto dalla RAL | IRPEF 2027",
    description: "Calcola subito il netto da €30.000 lordi con IRPEF 2027, INPS e detrazioni.",
    images: ["/og-image.png"],
    creator: "@quantoprendonetto",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Additional metadata for AI crawlers
  other: {
    // Google AI Overview signals
    "google-site-verification": "", // Add your verification code
    // Bing/Microsoft Copilot
    "msvalidate.01": "",
    // AI content classification
    "article:section": "Finanza Personale",
    "article:tag": "stipendio netto, IRPEF, INPS, RAL, calcolo busta paga, detrazioni fiscali",
    // Speakable content hint
    "speakable": "true",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${sans.variable} ${heading.variable} scroll-smooth`} data-scroll-behavior="smooth">
      <head>
        {/* Structured Data for AI Overview, GEO, AEO optimization */}
        <WebApplicationSchema />
        <FAQSchema />
        <HowToSchema />
        <OrganizationSchema />
      </head>
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
