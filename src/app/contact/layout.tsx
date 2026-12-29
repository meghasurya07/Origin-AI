import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { makeBreadcrumbJsonLd } from "../lib/breadcrumbs";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Origin AI to deploy frontier open-source AI models inside air-gapped, on-premise environments for defense, banking, healthcare, and critical infrastructure. No data leaves the room.",
  openGraph: {
    title: "Contact Origin AI - AI for the Air-Gapped Economy",
    description:
      "Start an air-gapped AI deployment or security consultation with Origin AI. Frontier models fine-tuned on your infrastructure with zero cloud exposure.",
    url: "https://www.originai.in/contact",
  },
  twitter: {
    title: "Contact Origin AI - AI for the Air-Gapped Economy",
    description:
      "Deploy frontier AI behind your walls with Origin AI. Air-gapped, fine-tuned, and enterprise-secured.",
  },
  alternates: {
    canonical: "https://www.originai.in/contact",
  },
};

const breadcrumbJsonLd = makeBreadcrumbJsonLd([
  { name: "Contact", path: "/contact" },
]);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
