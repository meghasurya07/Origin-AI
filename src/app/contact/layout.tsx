import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { makeBreadcrumbJsonLd } from "../lib/breadcrumbs";

export const metadata: Metadata = {
  title: "Request a Demo",
  description:
    "Request a demo of Origin AI's air-gapped AI deployment. See how we deploy frontier open-source models on your infrastructure - fine-tuned with your data, no internet required, no data leaves the room.",
  openGraph: {
    title: "Request a Demo - Origin AI | Air-Gapped AI Deployment",
    description:
      "See how Origin AI deploys frontier open-source AI models on-premise inside air-gapped environments for defense, banking, healthcare, and critical infrastructure.",
    url: "https://www.originai.in/contact",
  },
  twitter: {
    title: "Request a Demo - Origin AI | Air-Gapped AI Deployment",
    description:
      "See how Origin AI deploys frontier AI on-premise inside air-gapped environments. No data leaves the room.",
  },
  alternates: {
    canonical: "https://www.originai.in/contact",
  },
};

const breadcrumbJsonLd = makeBreadcrumbJsonLd([
  { name: "Request a Demo", path: "/contact" },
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
