"use client";

import Navbar from "./components/Navbar";
import SupportedBy from "./components/SupportedBy";
import PartnerNetworks from "./components/PartnerNetworks";
import CTASection from "./components/CTASection";
import FooterWrapper from "./components/FooterWrapper";
import BackgroundVideo from "./components/BackgroundVideo";
import SectionLabel from "./components/SectionLabel";
import PillarGrid from "./components/PillarGrid";

// ── Data ──────────────────────────────────────────────────────────────

/** Hero quick-links shown below the sub-heading. */
const HERO_LINKS = [
  { label: "Our Mission", href: "/about" },
  { label: "Latest News", href: "/news" },
  { label: "Careers", href: "/careers" },
] as const;

const HERO_LINK_CLASS =
  "text-white/50 hover:text-white text-xs sm:text-sm transition-colors underline underline-offset-2 decoration-white/20 hover:decoration-white/50";

/** SEO pillar cards in the "What is Origin AI?" section. */
const ORIGIN_AI_PILLARS = [
  {
    title: "Air-Gapped Deployment",
    description:
      "Origin AI deploys open-source AI models on your infrastructure - fully air-gapped, no internet required. Your data never leaves the room. Zero cloud dependency, total operational sovereignty.",
  },
  {
    title: "Fine-Tuned for Your Domain",
    description:
      "We fine-tune frontier open-weight models with your proprietary data - classified documents, medical records, financial models - delivering 20-40% better performance than generic cloud APIs.",
  },
  {
    title: "Built-In Cybersecurity",
    description:
      "Every deployment ships with enterprise-grade threat detection, adversarial ML defense, encrypted inference pipelines, and compliance-ready audit trails for HIPAA, FedRAMP, SOC 2, and CMMC.",
  },
] as const;

/** Industry vertical cards for the target sectors section. */
const INDUSTRY_VERTICALS = [
  {
    title: "Defense & Intelligence",
    description:
      "Tactical edge AI for air-gapped command-and-control, ISR processing, and autonomous systems. CMMC 2.0, DoD IL5/IL6 ready. Built for classified networks where no data can leave the perimeter.",
  },
  {
    title: "Banking & Finance",
    description:
      "On-premise AI for proprietary trading algorithms, fraud detection, and regulatory compliance. Full data residency, bank secrecy adherence, and zero exposure to third-party model providers.",
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "HIPAA-compliant AI running inside hospital infrastructure. Process EHRs, medical imaging, and clinical notes locally - patient data stays on hospital servers, never touches an external API.",
  },
  {
    title: "Critical Infrastructure",
    description:
      "AI for nuclear plants, power grids, water systems, and energy networks. IEC 62443 compliant, fully disconnected operation, with sub-100ms inference for real-time safety-critical decisions.",
  },
] as const;

// ── Component ─────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="relative w-full min-h-[115vh] overflow-x-hidden flex flex-col items-center font-sans selection:bg-white/20 selection:text-white">
      {/* ── Fixed Background Video ─────────────────── */}
      <BackgroundVideo />

      {/* ── Navbar ────────────────────────────────────── */}
      <Navbar />

      {/* ── Gradient overlay for text readability ───── */}
      <div className="fixed inset-x-0 bottom-0 h-2/3 lg:h-1/2 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-[1] pointer-events-none" />

      {/* ── Hero Content (independent, full-width) ───── */}
      <div className="relative z-10 w-full h-[100dvh] min-h-[480px] flex flex-col justify-center md:justify-end px-4 sm:px-8 md:px-12 lg:px-16 pb-6 sm:pb-14 md:pb-14 lg:pb-16 pt-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-5 lg:gap-16">
          {/* Headline */}
          <div className="lg:max-w-[55%] shrink-0">
            <SectionLabel
              text="AI for the air-gapped economy"
              className="mb-3 sm:mb-4"
            />
            <h1 className="text-white text-4xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.15] sm:leading-[1.1] md:leading-[1.08] tracking-tight">
              <span className="sr-only">Origin AI - </span>
              Frontier AI that runs behind your walls.{" "}
              <span className="bg-[linear-gradient(90deg,#0ea5e9,#7dd3fc,#0ea5e9)] bg-clip-text text-transparent">
                No data leaves the room.
              </span>
            </h1>
          </div>

          {/* Paragraph */}
          <div className="lg:max-w-md">
            <p className="text-white/70 text-sm sm:text-sm lg:text-lg leading-relaxed max-w-lg lg:max-w-none">
              The most valuable data in the world can&apos;t be sent to an AI
              API. We deploy open-source models on your infrastructure -
              fine-tuned with your data, running without internet, secured with
              enterprise cybersecurity. No cloud. No exposure. No compromise.
            </p>
            <div className="flex items-center gap-4 mt-4 lg:mt-5">
              {HERO_LINKS.map((link, i) => (
                <span key={link.href} className="contents">
                  {i > 0 && (
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                  )}
                  <a className={HERO_LINK_CLASS} href={link.href}>
                    {link.label}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── What is Origin AI? (crawlable content for SEO) ── */}
      <section
        id="solutions"
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 mt-20 sm:mt-28 md:mt-36 scroll-mt-24"
      >
        <div className="liquid-glass rounded-2xl p-6 sm:p-10 md:p-12">
          <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            What is Origin AI?
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-6">
            Origin AI is an Indian AI company founded in 2025 that deploys frontier open-source AI models inside air-gapped, on-premise environments for defense contractors, banks, hospitals, and critical infrastructure operators. We fine-tune models with your proprietary data and deliver them on your hardware - fully offline, fully sovereign, fully secure. No data ever leaves your facility.
          </p>
          <PillarGrid items={ORIGIN_AI_PILLARS} />
        </div>
      </section>

      {/* ── Industries We Serve ─────────────────────── */}
      <section
        id="industries"
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 mt-16 sm:mt-20 md:mt-24 scroll-mt-24"
      >
        <div className="liquid-glass rounded-2xl p-6 sm:p-10 md:p-12">
          <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            Industries We Serve
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-6">
            Origin AI serves organizations where data sovereignty is non-negotiable - where sending information to a cloud API is not an option. We bring the full power of frontier AI to the most secure environments on Earth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {INDUSTRY_VERTICALS.map((item) => (
              <div key={item.title} className="border-t border-white/10 pt-4">
                <p className="text-white text-sm font-semibold uppercase tracking-wider mb-2">
                  {item.title}
                </p>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Supported By ──────────────────────────── */}
      <SupportedBy />

      {/* ── Partner Networks ──────────────────────── */}
      <PartnerNetworks />

      {/* ── CTA Section ─────────────────────────────── */}
      <CTASection />

      {/* ── Footer ──────────────────────────────────── */}
      <FooterWrapper />
    </main>
  );
}
