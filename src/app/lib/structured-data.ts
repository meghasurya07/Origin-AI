/**
 * Schema.org structured data objects for the root layout.
 * Covers Organization, WebSite, Navigation, FAQ, Service, and Speakable schemas
 * for comprehensive SEO, AEO, GEO, and AIO optimization.
 */

const BASE_URL = "https://www.originai.in";

/** Organization entity (with ResearchOrganization subtype). */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  additionalType: "https://schema.org/ResearchOrganization",
  "@id": `${BASE_URL}/#organization`,
  name: "Origin AI",
  alternateName: [
    "Origin AI India",
    "Origin AI Air-Gapped",
    "Origin AI On-Premise",
    "originai.in",
  ],
  legalName: "Origin AI",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/og-image.png`,
    width: 1200,
    height: 630,
  },
  image: `${BASE_URL}/og-image.png`,
  description:
    "Origin AI deploys frontier open-source AI models on-premise inside air-gapped environments for defense, banking, healthcare, and critical infrastructure. Founded in India in 2025 by Megha Surya Bodepudi and Mahesh Bodepudi. We fine-tune models with your proprietary data and deliver them on your hardware - fully offline, fully sovereign, fully secure. No data leaves the room.",
  foundingDate: "2025",
  foundingLocation: {
    "@type": "Place",
    name: "India",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
  },
  areaServed: [
    {
      "@type": "Country",
      name: "India",
    },
    {
      "@type": "Place",
      name: "Global",
    },
  ],
  knowsAbout: [
    "Air-Gapped AI Deployment",
    "On-Premise AI",
    "AI for Air-Gapped Economy",
    "Open-Source LLM Deployment",
    "AI Fine-Tuning",
    "Enterprise AI Cybersecurity",
    "HIPAA Compliant AI",
    "FedRAMP AI",
    "SOC 2 AI",
    "CMMC AI Compliance",
    "Defense AI",
    "Healthcare AI",
    "Banking AI",
    "Critical Infrastructure AI",
    "Data Sovereignty",
    "Large Language Models",
    "Machine Learning",
    "Deep Learning",
  ],
  knowsLanguage: ["en", "hi"],
  founders: [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#megha`,
      name: "Megha Surya Bodepudi",
      jobTitle: "Co-Founder",
      url: `${BASE_URL}/about`,
      sameAs: [
        "https://www.linkedin.com/in/megha-surya-bodepudi-2b292b316/",
      ],
      worksFor: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#mahesh`,
      name: "Mahesh Bodepudi",
      jobTitle: "Co-Founder",
      url: `${BASE_URL}/about`,
      sameAs: ["https://www.linkedin.com/in/maheshbodepudi/"],
      worksFor: { "@id": `${BASE_URL}/#organization` },
    },
  ],
  sameAs: [
    "https://www.linkedin.com/company/originailabs/",
    "https://www.linkedin.com/in/megha-surya-bodepudi-2b292b316/",
    "https://www.linkedin.com/in/maheshbodepudi/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "megha@originai.in",
    contactType: "general",
  },
};

/** WebSite schema linked to the Organization. */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Origin AI",
  alternateName: [
    "Origin AI India",
    "originai.in",
    "AI for the Air-Gapped Economy",
  ],
  url: BASE_URL,
  publisher: { "@id": `${BASE_URL}/#organization` },
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://www.google.com/search?q=site%3Aoriginai.in+{search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

/** SiteNavigationElement graph for primary nav links. */
export const navigationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SiteNavigationElement",
      name: "About Origin AI",
      url: `${BASE_URL}/about`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Origin AI Careers",
      url: `${BASE_URL}/careers`,
    },
    {
      "@type": "SiteNavigationElement",
      name: "Origin AI News",
      url: `${BASE_URL}/news`,
    },
  ],
};

/** Service schema - describes what Origin AI offers (AEO/GEO). */
export const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE_URL}/#service`,
  name: "Air-Gapped AI Deployment",
  description:
    "Origin AI deploys frontier open-source AI models (Llama, Gemma, Mistral, DeepSeek, Qwen) on-premise inside air-gapped environments. We fine-tune models with proprietary data, deliver them on customer hardware, and provide enterprise cybersecurity services. No internet connection required. No data leaves the facility.",
  provider: { "@id": `${BASE_URL}/#organization` },
  serviceType: "AI Deployment and Fine-Tuning",
  areaServed: "Global",
  audience: {
    "@type": "Audience",
    audienceType:
      "Defense contractors, banks, hospitals, nuclear plants, critical infrastructure operators, and government agencies",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Origin AI Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Air-Gapped AI Deployment",
          description:
            "Deploy frontier open-source LLMs on your infrastructure with zero internet dependency. Fully offline, fully sovereign.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "On-Premise Fine-Tuning",
          description:
            "Custom fine-tuning with your proprietary data for 20-40% better performance than generic cloud APIs on domain-specific tasks.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Enterprise AI Cybersecurity",
          description:
            "Adversarial ML defense, encrypted inference pipelines, and compliance-ready audit trails for HIPAA, FedRAMP, SOC 2, and CMMC.",
        },
      },
    ],
  },
};

/** Homepage FAQ schema for AEO (Answer Engine Optimization). */
export const homepageFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${BASE_URL}/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "What is air-gapped AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Air-gapped AI refers to artificial intelligence systems that run on infrastructure completely disconnected from the internet. These systems operate inside physically isolated networks where no data can enter or leave electronically. Origin AI deploys open-source AI models in these environments for organizations that cannot send their data to cloud AI APIs - including defense contractors, banks, hospitals, and nuclear plants.",
      },
    },
    {
      "@type": "Question",
      name: "Why can't some organizations use cloud AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Many organizations handle data that is too sensitive, classified, or regulated to send to external AI APIs. Defense contractors work with classified intelligence on air-gapped networks. Banks protect proprietary trading algorithms and consumer financial data. Hospitals must comply with HIPAA regulations for patient records. Nuclear plants and power grids operate on isolated networks for safety. For these organizations, sending data to a cloud AI provider is either illegal, against regulations, or an unacceptable security risk.",
      },
    },
    {
      "@type": "Question",
      name: "What AI models does Origin AI deploy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI deploys frontier open-weight models including Meta Llama, Google Gemma, Mistral, DeepSeek, and Qwen. These models are fine-tuned with each customer's proprietary data to achieve 20-40% better performance on domain-specific tasks compared to generic cloud APIs. All models run entirely on the customer's own hardware with no internet connection required.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does Origin AI serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI serves four primary industries: (1) Defense and Intelligence - tactical edge AI for air-gapped command-and-control, ISR processing, and autonomous systems with CMMC 2.0 and DoD IL5/IL6 compliance. (2) Banking and Finance - on-premise AI for trading algorithms, fraud detection, and regulatory compliance. (3) Healthcare - HIPAA-compliant AI running inside hospital infrastructure for EHR processing and medical imaging. (4) Critical Infrastructure - AI for nuclear plants, power grids, and water systems with IEC 62443 compliance.",
      },
    },
    {
      "@type": "Question",
      name: "What compliance standards does Origin AI support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI deployments are designed for compliance with HIPAA (healthcare), FedRAMP High (federal government), SOC 2 Type II (enterprise), CMMC 2.0 (defense), DoD Impact Levels IL5 and IL6 (classified defense), and IEC 62443 (critical infrastructure). Every deployment includes encrypted inference pipelines, role-based access control, immutable audit trails, and adversarial ML defense.",
      },
    },
    {
      "@type": "Question",
      name: "How does Origin AI ensure data security?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Origin AI ensures data security through complete air-gapping - the AI system runs on the customer's own hardware with absolutely no internet connection. No data, model weights, or telemetry ever leaves the facility. Additionally, every deployment includes enterprise-grade cybersecurity: adversarial ML defense against prompt injection and data poisoning, encrypted inference pipelines, role-based access control (RBAC), and immutable compliance audit trails.",
      },
    },
  ],
};

/** Speakable schema for voice search optimization (AEO). */
export const speakableJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/#webpage`,
  name: "Origin AI - AI for the Air-Gapped Economy",
  url: BASE_URL,
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".prose-custom p:first-of-type"],
  },
  mainEntity: { "@id": `${BASE_URL}/#organization` },
  about: { "@id": `${BASE_URL}/#service` },
};

/** HowTo schema - describes the deployment process (AEO/GEO). */
export const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How Origin AI Deploys Air-Gapped AI",
  description:
    "Origin AI's process for deploying frontier open-source AI models on-premise inside air-gapped environments.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Security Assessment",
      text: "We assess your infrastructure, security requirements, and compliance needs (HIPAA, FedRAMP, SOC 2, CMMC) to design the optimal air-gapped deployment architecture.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Model Selection and Fine-Tuning",
      text: "We select the best open-source model (Llama, Gemma, Mistral, DeepSeek, Qwen) for your use case and fine-tune it with your proprietary data to achieve 20-40% better performance on domain-specific tasks.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "On-Premise Deployment",
      text: "We deploy the fine-tuned model on your hardware - NVIDIA GPU servers, ruggedized edge nodes, or enterprise data centers - fully air-gapped with no internet connection required.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Cybersecurity Hardening",
      text: "We secure the deployment with adversarial ML defense, encrypted inference pipelines, role-based access control, and compliance-ready audit trails. No data ever leaves your facility.",
    },
  ],
};
