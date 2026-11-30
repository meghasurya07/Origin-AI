"use client";

import { useState } from "react";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { motion } from "motion/react";
import { FADE_UP } from "../lib/animations";
import BackgroundVideo from "../components/BackgroundVideo";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// ── Types ─────────────────────────────────────────────────────────────

type SubmitStatus = "idle" | "loading" | "success" | "error";

// ── Data ──────────────────────────────────────────────────────────────

const INDUSTRIES = [
  "Defense & Intelligence",
  "Banking & Finance",
  "Healthcare & Life Sciences",
  "Critical Infrastructure",
  "Government",
  "Energy & Utilities",
  "Other",
] as const;

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda",
  "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain",
  "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria",
  "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada",
  "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros",
  "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
  "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica",
  "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador",
  "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji",
  "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece",
  "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras",
  "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel",
  "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya",
  "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho",
  "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar",
  "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands",
  "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco",
  "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru",
  "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria",
  "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau",
  "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines",
  "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda",
  "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines",
  "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal",
  "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia",
  "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan",
  "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria",
  "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga",
  "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda",
  "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay",
  "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen",
  "Zambia", "Zimbabwe",
] as const;

const ORG_SIZES = [
  "1-50",
  "51-200",
  "201-1,000",
  "1,001-10,000",
  "10,000+",
] as const;

// ── Styles ────────────────────────────────────────────────────────────

const LABEL_CLASS = "block text-white/70 text-xs font-medium uppercase tracking-wider mb-1.5";
const INPUT_CLASS =
  "w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/25 outline-none focus:border-white/30 focus:bg-white/[0.06] transition-colors";
const SELECT_CLASS =
  "w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-white/30 focus:bg-white/[0.06] transition-colors appearance-none cursor-pointer text-white/50 [&:has(option:checked:not([value='']])]:text-white";

// ── Component ─────────────────────────────────────────────────────────

export default function ContactPage() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    country: "",
    jobTitle: "",
    phone: "",
    industry: "",
    orgSize: "",
    useCase: "",
    consent: true,
  });

  const update = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("Thank you. We will be in touch shortly.");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <main className="relative w-full min-h-screen bg-black font-sans selection:bg-white/20 selection:text-white">
      {/* ── Background Video ──────────────────────── */}
      <BackgroundVideo />
      <div className="fixed inset-0 bg-black/70 z-[1]" />

      {/* ── Logo ──────────────────────────────────── */}
      <div className="relative z-20 absolute top-2 sm:top-3 md:top-5 -left-4 sm:-left-1 md:left-0 overflow-hidden h-10 sm:h-14 md:h-20 flex items-center">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Origin AI.png"
            alt="Origin AI - AI for the Air-Gapped Economy"
            width="600"
            height="400"
            className="h-28 sm:h-36 md:h-48 w-auto -my-4 sm:-my-6 md:-my-8"
          />
        </Link>
      </div>

      {/* ── Split Layout ──────────────────────────── */}
      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen">
        {/* ── Left: Hero Pitch ──────────────────── */}
        <div className="relative lg:w-[45%] flex flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-14 pt-28 sm:pt-36 pb-10 lg:pb-0 lg:pt-0">
          {/* Subtle gradient background on left */}
          <div className="absolute inset-0 pointer-events-none" />

          <motion.div {...FADE_UP} transition={{ duration: 0.8 }} className="relative z-10">
            <h1 className={`${playfair.className} text-white text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-medium leading-[1.05] tracking-[-0.01em] mb-6`}>
              See Why{" "}
              <span className="bg-gradient-to-r from-[#F97316] to-[#FBBF24] bg-clip-text text-transparent whitespace-nowrap">
                Air-Gapped
              </span>{" "}
              Organizations Choose <span className="bg-[linear-gradient(90deg,#0ea5e9,#7dd3fc,#0ea5e9)] bg-clip-text text-transparent whitespace-nowrap">Origin AI.</span>
            </h1>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-md mb-10">
              Purpose built for the world&apos;s most secure environments.
              Request a demo to see how we deploy frontier AI behind your
              walls - with no data leaving the room.
            </p>

            {/* Supported by */}
            <div className="flex items-center gap-6">
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                Supported by
              </span>
              <a
                href="https://www.sarvam.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/sarvam_logo.svg"
                  alt="Sarvam AI"
                  width="80"
                  height="30"
                  className="h-8 w-auto opacity-40 hover:opacity-70 transition-opacity"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── Right: Form ───────────────────────── */}
        <div className="lg:w-[55%] flex items-center justify-center px-4 sm:px-8 md:px-12 lg:px-16 py-10 lg:py-20">
          <motion.div
            {...FADE_UP}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="w-full max-w-lg"
          >
            {status === "success" ? (
              /* ── Success State ────────────── */
              <div className="liquid-glass rounded-2xl p-8 sm:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-emerald-400 text-2xl">✓</span>
                </div>
                <h2 className="text-white text-xl sm:text-2xl font-semibold mb-3">
                  Request Received
                </h2>
                <p className="text-white/50 text-sm leading-relaxed mb-8">
                  {message}
                </p>
                <Link
                  href="/"
                  className="inline-block bg-white text-black text-sm font-medium px-6 py-3 rounded-full hover:bg-white/90 transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            ) : (
              /* ── Form ────────────────────── */
              <form onSubmit={handleSubmit} className="liquid-glass rounded-2xl p-6 sm:p-8 md:p-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* First Name */}
                  <div>
                    <label htmlFor="firstName" className={LABEL_CLASS}>
                      First Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      required
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={(e) => update("firstName", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label htmlFor="lastName" className={LABEL_CLASS}>
                      Last Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      required
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={(e) => update("lastName", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Business Email */}
                  <div>
                    <label htmlFor="email" className={LABEL_CLASS}>
                      Business Email <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Organization */}
                  <div>
                    <label htmlFor="company" className={LABEL_CLASS}>
                      Organization <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      required
                      placeholder="Organization Name"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Country */}
                <div className="mb-5">
                  <label htmlFor="country" className={LABEL_CLASS}>
                    Country <span className="text-sky-400">*</span>
                  </label>
                  <select
                    id="country"
                    required
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    className={SELECT_CLASS}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c} className="bg-neutral-900 text-white">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* Job Title */}
                  <div>
                    <label htmlFor="jobTitle" className={LABEL_CLASS}>
                      Job Title <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="jobTitle"
                      type="text"
                      required
                      placeholder="Job Title"
                      value={form.jobTitle}
                      onChange={(e) => update("jobTitle", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className={LABEL_CLASS}>
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  {/* Industry */}
                  <div>
                    <label htmlFor="industry" className={LABEL_CLASS}>
                      Industry <span className="text-sky-400">*</span>
                    </label>
                    <select
                      id="industry"
                      required
                      value={form.industry}
                      onChange={(e) => update("industry", e.target.value)}
                      className={SELECT_CLASS}
                    >
                      <option value="" disabled>
                        Select...
                      </option>
                      {INDUSTRIES.map((i) => (
                        <option key={i} value={i} className="bg-neutral-900 text-white">
                          {i}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Org Size */}
                  <div>
                    <label htmlFor="orgSize" className={LABEL_CLASS}>
                      Organization Size <span className="text-sky-400">*</span>
                    </label>
                    <select
                      id="orgSize"
                      required
                      value={form.orgSize}
                      onChange={(e) => update("orgSize", e.target.value)}
                      className={SELECT_CLASS}
                    >
                      <option value="" disabled>
                        Select...
                      </option>
                      {ORG_SIZES.map((s) => (
                        <option key={s} value={s} className="bg-neutral-900 text-white">
                          {s} employees
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Use Case */}
                <div className="mb-6">
                  <label htmlFor="useCase" className={LABEL_CLASS}>
                    Tell us about your use case
                  </label>
                  <textarea
                    id="useCase"
                    rows={3}
                    placeholder="Briefly describe what you're looking to deploy..."
                    value={form.useCase}
                    onChange={(e) => update("useCase", e.target.value)}
                    className={`${INPUT_CLASS} resize-none`}
                  />
                </div>

                {/* Consent */}
                <label className="flex items-start gap-3 mb-8 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/5 text-sky-500 focus:ring-sky-500/30 focus:ring-offset-0 cursor-pointer"
                  />
                  <span className="text-white/40 text-sm leading-relaxed group-hover:text-white/50 transition-colors">
                    Yes, I would like to receive communications regarding
                    Origin AI&apos;s products, services, and events. I can
                    unsubscribe at any time.
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-white text-black text-sm font-semibold uppercase tracking-wider py-3.5 rounded-full hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Submitting..." : "Submit"}
                </button>

                {/* Error message */}
                {status === "error" && message && (
                  <p className="mt-4 text-red-400 text-xs text-center">{message}</p>
                )}

                {/* Privacy note */}
                <p className="mt-5 text-white/40 text-xs text-center leading-relaxed">
                  For details about how we collect, use, and protect your
                  information, please see our{" "}
                  <Link href="/privacy" className="underline hover:text-white/60 transition-colors">
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
