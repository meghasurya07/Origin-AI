import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { makeBreadcrumbJsonLd } from "../lib/breadcrumbs";

export const metadata: Metadata = {
  title: "About",
  description:
    "Origin AI deploys frontier open-source AI models on-premise inside air-gapped environments for defense, banking, healthcare, and critical infrastructure. Founded in India in 2025 by Megha Surya Bodepudi and Mahesh Bodepudi. No data leaves the room.",
  openGraph: {
    title: "About Origin AI - Air-Gapped AI Deployment, Mission & Team",
    description:
      "Origin AI deploys open-source AI models on-premise inside air-gapped environments. Meet the founding team and learn about our mission to bring frontier AI behind your walls.",
    url: "https://www.originai.in/about",
  },
  twitter: {
    title: "About Origin AI - Air-Gapped AI Deployment, Mission & Team",
    description:
      "We deploy open-source AI on-premise inside air-gapped environments for defense, banking, healthcare, and critical infrastructure. No data leaves the room.",
  },
  alternates: {
    canonical: "https://www.originai.in/about",
  },
};

const breadcrumbJsonLd = makeBreadcrumbJsonLd([
  { name: "About", path: "/about" },
]);

// FAQ structured data for AEO (Answer Engine Optimization)
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Origin AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI is an Indian AI company founded in 2025 that deploys frontier open-source AI models on-premise inside air-gapped environments for defense contractors, banks, hospitals, and critical infrastructure operators. We fine-tune models with proprietary data, running without internet connection. No data leaves the room.",
      },
    },
    {
      "@type": "Question",
      name: "Who founded Origin AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI was co-founded by Megha Surya Bodepudi and Mahesh Bodepudi in 2025 in India.",
      },
    },
    {
      "@type": "Question",
      name: "What does Origin AI do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI deploys open-source AI models (Llama, Gemma, Mistral, DeepSeek, Qwen) on customer infrastructure inside air-gapped environments. We fine-tune these models with proprietary data for 20-40% better performance on domain-specific tasks, and provide enterprise cybersecurity services alongside every deployment. No internet connection is required - no data ever leaves the facility.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does Origin AI serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI serves defense and intelligence agencies, banks and financial institutions, hospitals and healthcare providers, critical infrastructure operators (nuclear plants, power grids, water systems), and government organizations - any sector where data sovereignty is non-negotiable and sending data to a cloud AI API is not an option.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Origin AI based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI is based in India. The company builds sovereign AI infrastructure and deploys air-gapped AI systems for organizations globally.",
      },
    },
  ],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />
      {children}
    </>
  );
}
