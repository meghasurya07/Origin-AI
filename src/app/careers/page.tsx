"use client";

import { motion } from "motion/react";
import PageShell from "../components/PageShell";
import SectionLabel from "../components/SectionLabel";
import { MailIcon } from "../components/Icons";
import { FADE_UP, easeOutTransition } from "../lib/animations";

export default function CareersPage() {
  return (
    <PageShell>
      {/* ── Hero ─────────────────────────────── */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 pt-32 sm:pt-40 pb-12 sm:pb-16">
        <motion.div {...FADE_UP} transition={easeOutTransition()}>
          <SectionLabel text="Careers" />
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight mb-6">
            Deploy frontier AI behind the world&apos;s most secure{" "}
            <span className="bg-[linear-gradient(90deg,#0ea5e9,#7dd3fc,#0ea5e9)] bg-clip-text text-transparent">
              walls
            </span>
          </h1>
          <p className="text-white/60 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
            We are assembling a world-class team of engineers, security
            researchers, and ML specialists to deploy frontier AI inside
            air-gapped environments for defense, banking, healthcare, and
            critical infrastructure. If you want to bring AI to the places
            that need it most, you belong here.
          </p>
        </motion.div>
      </section>

      {/* ── Opportunities Card ───────────────── */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 pb-16 sm:pb-20">
        <motion.div
          {...FADE_UP}
          transition={easeOutTransition(0.15)}
          className="liquid-glass rounded-2xl p-6 sm:p-10 md:p-12 text-center flex flex-col items-center"
        >
          <h2 className="text-white text-xl sm:text-2xl font-semibold tracking-tight mb-4">
            Build with Us
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-2xl mb-8">
            We are building the infrastructure that brings frontier AI to the air-gapped economy. While we are not actively listing specific roles, we are always looking for exceptional engineers, security researchers, and ML specialists who think from first principles. If you thrive in high-ownership environments and want to deploy AI where it matters most, we want to hear from you.
          </p>
          <a
            href="mailto:megha@originai.in"
            className="inline-flex items-center gap-2 bg-white text-black text-sm font-medium px-6 py-3 rounded-full hover:bg-white/90 transition-colors"
          >
            <MailIcon size={16} className="mt-0.5" />
            Send Speculative Application
          </a>
        </motion.div>
      </section>
    </PageShell>
  );
}
