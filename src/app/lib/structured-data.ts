/**
 * Schema.org structured data objects for the root layout.
 * Extracted from layout.tsx to keep the layout component lean.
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
  alternateName: ["Origin AI India", "originai.in", "AI for the Air-Gapped Economy"],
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
