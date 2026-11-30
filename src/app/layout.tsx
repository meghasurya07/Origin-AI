import type { Metadata } from "next";
import { Geist } from "next/font/google";
import JsonLd from "./components/JsonLd";
import {
  organizationJsonLd,
  websiteJsonLd,
  navigationJsonLd,
  serviceJsonLd,
  homepageFaqJsonLd,
  speakableJsonLd,
  howToJsonLd,
} from "./lib/structured-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Origin AI - AI for the Air-Gapped Economy | On-Premise AI Deployment",
    template: "%s - Origin AI",
  },
  description:
    "Origin AI deploys frontier open-source AI models on-premise inside air-gapped environments for defense, banking, healthcare, and critical infrastructure. Fine-tuned with your data, no internet required. No data leaves the room. Founded in India by Megha Surya Bodepudi and Mahesh Bodepudi.",
  keywords: [
    "Origin AI",
    "Origin AI India",
    "originai.in",
    "air-gapped AI",
    "on-premise AI deployment",
    "air-gapped economy",
    "on-premise LLM",
    "air-gapped LLM deployment",
    "enterprise AI deployment",
    "defense AI",
    "healthcare AI on-premise",
    "banking AI on-premise",
    "HIPAA compliant AI",
    "FedRAMP AI",
    "SOC 2 AI",
    "CMMC AI",
    "fine-tuned AI models",
    "open-source AI deployment",
    "data sovereignty AI",
    "cybersecurity AI",
    "Indian AI startup",
    "Megha Surya Bodepudi",
    "Mahesh Bodepudi",
    "Origin AI founders",
  ],
  metadataBase: new URL("https://www.originai.in"),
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
  openGraph: {
    title: "Origin AI - AI for the Air-Gapped Economy | originai.in",
    description:
      "Origin AI deploys frontier open-source AI models on-premise inside air-gapped environments for defense, banking, healthcare, and critical infrastructure. Fine-tuned with your data, no internet required. No data leaves the room.",
    url: "https://www.originai.in",
    siteName: "Origin AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Origin AI - AI for the Air-Gapped Economy",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Origin AI - AI for the Air-Gapped Economy",
    description:
      "We deploy frontier open-source AI models on-premise inside air-gapped environments. Fine-tuned with your data, no internet required. No data leaves the room.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://www.originai.in",
    languages: {
      "en-IN": "https://www.originai.in",
    },
  },
  icons: {
    icon: [
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <link rel="alternate" hrefLang="en-IN" href="https://www.originai.in" />
      </head>
      <body className="bg-black">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={navigationJsonLd} />
        <JsonLd data={serviceJsonLd} />
        <JsonLd data={homepageFaqJsonLd} />
        <JsonLd data={speakableJsonLd} />
        <JsonLd data={howToJsonLd} />
        {children}
      </body>
    </html>
  );
}
