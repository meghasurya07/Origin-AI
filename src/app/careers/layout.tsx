import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { makeBreadcrumbJsonLd } from "../lib/breadcrumbs";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Origin AI - deploy frontier open-source AI models inside air-gapped environments for defense, banking, healthcare, and critical infrastructure. We are hiring engineers, ML specialists, and security researchers.",
  openGraph: {
    title: "Careers at Origin AI - Deploy Frontier AI Behind Secure Walls",
    description:
      "Join Origin AI and help deploy frontier AI inside air-gapped environments for defense, banking, healthcare, and critical infrastructure.",
    url: "https://www.originai.in/careers",
  },
  twitter: {
    title: "Careers at Origin AI - Deploy Frontier AI Behind Secure Walls",
    description:
      "Join Origin AI and help deploy frontier AI inside air-gapped environments for defense, banking, healthcare, and critical infrastructure.",
  },
  alternates: {
    canonical: "https://www.originai.in/careers",
  },
};

const breadcrumbJsonLd = makeBreadcrumbJsonLd([
  { name: "Careers", path: "/careers" },
]);

export default function CareersLayout({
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
