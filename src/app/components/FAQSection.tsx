"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────

const FAQ_ITEMS = [
  {
    question: "What is air-gapped AI?",
    answer:
      "Air-gapped AI refers to artificial intelligence systems that run on infrastructure completely disconnected from the internet. These systems operate inside physically isolated networks where no data can enter or leave electronically. Origin AI deploys open-source AI models in these environments for organizations that cannot send their data to cloud AI APIs - including defense contractors, banks, hospitals, and nuclear plants.",
  },
  {
    question: "Why can't some organizations use cloud AI?",
    answer:
      "Many organizations handle data that is too sensitive, classified, or regulated to send to external AI APIs. Defense contractors work with classified intelligence on air-gapped networks. Banks protect proprietary trading algorithms and consumer financial data. Hospitals must comply with HIPAA regulations for patient records. Nuclear plants and power grids operate on isolated networks for safety. For these organizations, sending data to a cloud AI provider is either illegal, against regulations, or an unacceptable security risk.",
  },
  {
    question: "What AI models does Origin AI deploy?",
    answer:
      "Origin AI deploys frontier open-weight models including Meta Llama, Google Gemma, Mistral, DeepSeek, and Qwen. These models are fine-tuned with each customer's proprietary data to achieve 20-40% better performance on domain-specific tasks compared to generic cloud APIs. All models run entirely on the customer's own hardware with no internet connection required.",
  },
  {
    question: "What industries does Origin AI serve?",
    answer:
      "Origin AI serves four primary industries: Defense and Intelligence (tactical edge AI, CMMC 2.0, DoD IL5/IL6), Banking and Finance (trading algorithms, fraud detection, regulatory compliance), Healthcare (HIPAA-compliant AI for EHR processing, medical imaging), and Critical Infrastructure (nuclear plants, power grids, water systems, IEC 62443).",
  },
  {
    question: "What compliance standards does Origin AI support?",
    answer:
      "Origin AI deployments are designed for compliance with HIPAA (healthcare), FedRAMP High (federal government), SOC 2 Type II (enterprise), CMMC 2.0 (defense), DoD Impact Levels IL5 and IL6 (classified defense), and IEC 62443 (critical infrastructure). Every deployment includes encrypted inference pipelines, role-based access control, immutable audit trails, and adversarial ML defense.",
  },
  {
    question: "How does Origin AI ensure data security?",
    answer:
      "Origin AI ensures data security through complete air-gapping - the AI system runs on the customer's own hardware with absolutely no internet connection. No data, model weights, or telemetry ever leaves the facility. Additionally, every deployment includes enterprise-grade cybersecurity: adversarial ML defense against prompt injection and data poisoning, encrypted inference pipelines, role-based access control (RBAC), and immutable compliance audit trails.",
  },
] as const;

// ── Component ─────────────────────────────────────────────────────────

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-t border-white/10">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <h3 className="text-white text-sm sm:text-base font-medium leading-relaxed group-hover:text-white/90 transition-colors">
          {question}
        </h3>
        <ChevronDown
          size={16}
          className={`shrink-0 text-white/40 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-white/50 text-xs sm:text-sm leading-relaxed pb-5">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 mt-16 sm:mt-20 md:mt-24">
      <div className="liquid-glass rounded-2xl p-6 sm:p-10 md:p-12">
        <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-white/40 text-sm mb-6">
          Everything you need to know about air-gapped AI deployment.
        </p>
        <div>
          {FAQ_ITEMS.map((item, index) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
