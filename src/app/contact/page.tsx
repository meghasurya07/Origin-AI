"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Inter, Instrument_Serif } from "next/font/google";
import { Circle } from "lucide-react";
import { InstagramIcon, LinkedInIcon, XIcon } from "../components/Icons";

// ── Fonts ─────────────────────────────────────────────────────────────

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// ── Constants ─────────────────────────────────────────────────────────

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260602_150901_c45b90ec-18d7-42ff-90e2-b95d7109e330.mp4";

const SERVICES = [
  "Air-Gapped AI",
  "Fine-Tuning",
  "Cybersecurity",
  "Defense & Intel",
  "Banking & Finance",
  "Healthcare",
  "Critical Infra",
  "Compliance",
  "Other",
] as const;

const NAV_LINKS = [
  { label: "Solutions", href: "/#solutions" },
  { label: "Industries", href: "/#industries" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;

const INPUT_CLASS =
  "w-full min-w-0 text-base sm:text-sm px-2.5 sm:px-3 py-1.5 [@media(min-height:760px)]:py-2.5 rounded-xl border border-gray-200 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition";

// ── Helpers ───────────────────────────────────────────────────────────

interface SocialBtnProps {
  href: string;
  label: string;
  className: string;
  children: React.ReactNode;
}

function SocialBtn({ href, label, className, children }: SocialBtnProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 transition-opacity ${className}`}
    >
      <span aria-hidden="true">{children}</span>
    </a>
  );
}

// ── Page Component ────────────────────────────────────────────────────

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [successNote, setSuccessNote] = useState("Expect a reply within 24 hours.");
  const [error, setError] = useState("");

  useEffect(() => {
    if (sent) {
      document.title = "Thank you - Origin AI";
    }
  }, [sent]);

  const toggleService = (service: string) => {
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const focusContactInput = () => {
    document.getElementById("contact-name")?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    setError("");
    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          email,
          message,
          services: selected,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccessNote(
          res.status === 200
            ? data.message || "We already have your inquiry and will follow up shortly."
            : "Expect a reply within 24 hours."
        );
        setSent(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main
      style={{ "--font-geist-sans": inter.style.fontFamily } as React.CSSProperties}
      className="h-dvh w-full overflow-hidden bg-white p-2 sm:p-4 md:p-5 selection:bg-black/10 selection:text-black"
    >
      {/* ── Framed Viewport-Locked Video Card ───────────── */}
      <div className="relative h-full w-full flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-black">
        {/* Background video */}
        <video
          src={VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Subtle scrim for reliable white headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/10 pointer-events-none"
        />

        {/* Content layer */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col p-3 sm:p-5 md:p-6 [@media(min-height:820px)]:p-8 gap-2.5 sm:gap-4 [@media(min-height:820px)]:gap-6">
          {/* ── Top Navbar Pill ─────────────────────────── */}
          <header className="flex shrink-0">
            <nav
              aria-label="Primary"
              className="bg-white/60 backdrop-blur-md rounded-2xl shadow-sm pl-2.5 sm:pl-4 pr-1.5 sm:pr-2 py-1.5 sm:py-2 w-full sm:w-auto flex items-center gap-2.5 sm:gap-6"
            >
              <Link
                href="/"
                aria-label="Origin AI Home"
                className="flex items-center gap-2 shrink-0 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 rounded-lg transition-opacity"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icon.png"
                  alt=""
                  width={32}
                  height={32}
                  className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                />
                <span className="text-gray-900 text-sm font-semibold tracking-tight whitespace-nowrap">
                  Origin AI
                </span>
              </Link>

              <div className="hidden sm:flex items-center gap-5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-gray-800 text-sm font-medium hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 rounded transition-opacity whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={focusContactInput}
                className="bg-black text-white text-xs sm:text-sm font-medium px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-colors whitespace-nowrap ml-auto"
              >
                Request a demo
              </button>
            </nav>
          </header>

          {/* ── Flexible Spacer ─────────────────────────── */}
          <div className="flex-1 min-h-0" />

          {/* ── Bottom Row: Headline + Contact Card ─────── */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2.5 sm:gap-4 lg:gap-6 shrink-0">
            {/* Left Headline */}
            <h1 className="text-white text-[24px] [@media(min-height:740px)]:text-[28px] sm:text-4xl xl:text-5xl font-medium leading-[1.12] sm:leading-tight drop-shadow-lg lg:max-w-lg xl:max-w-2xl shrink-0">
              <span className="sr-only">Contact Origin AI - </span>
              Frontier AI deployed
              <br />
              behind your{" "}
              <span
                style={{
                  fontFamily: `${instrumentSerif.style.fontFamily}, serif`,
                  fontStyle: "italic",
                  fontWeight: 400,
                }}
              >
                walls
              </span>
            </h1>

            {/* Right Contact Card */}
            <div className="w-full lg:w-[min(480px,45%)] shrink-0">
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
                <div className="p-3 [@media(min-height:760px)]:p-4 [@media(min-height:860px)]:p-6 flex flex-col gap-2 [@media(min-height:760px)]:gap-3 [@media(min-height:860px)]:gap-4">
                  {/* Card Heading */}
                  <h2 className="text-lg [@media(min-height:760px)]:text-xl [@media(min-height:860px)]:text-2xl font-semibold text-black tracking-tight leading-tight">
                    Say hello! 👋
                  </h2>

                  {/* Email + Socials Row */}
                  <div className="flex flex-row items-center justify-between gap-2 sm:gap-3 bg-gray-50 rounded-2xl px-2.5 sm:px-4 py-1.5 sm:py-2.5">
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] sm:text-xs text-gray-500 leading-tight">
                        Drop us a line
                      </span>
                      <a
                        href="mailto:megha@originai.in"
                        className="text-[13px] sm:text-sm text-blue-600 font-semibold hover:underline truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded leading-snug"
                      >
                        megha@originai.in
                      </a>
                    </div>

                    <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                      <SocialBtn
                        href="https://x.com"
                        label="Origin AI on X"
                        className="bg-gray-100 text-gray-800"
                      >
                        <XIcon size={13} />
                      </SocialBtn>
                      <SocialBtn
                        href="https://www.originai.in"
                        label="Origin AI website"
                        className="bg-pink-100 text-pink-500"
                      >
                        <Circle size={13} aria-hidden="true" />
                      </SocialBtn>
                      <SocialBtn
                        href="https://instagram.com"
                        label="Origin AI on Instagram"
                        className="bg-orange-100 text-orange-400"
                      >
                        <InstagramIcon size={13} />
                      </SocialBtn>
                      <SocialBtn
                        href="https://www.linkedin.com/company/originailabs/"
                        label="Origin AI on LinkedIn"
                        className="bg-blue-100 text-blue-600"
                      >
                        <LinkedInIcon size={13} />
                      </SocialBtn>
                    </div>
                  </div>

                  {/* OR Divider */}
                  <div className="flex items-center gap-3" aria-hidden="true">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-gray-400 font-medium text-xs [@media(min-height:760px)]:text-sm leading-none">
                      OR
                    </span>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  {/* Form / Success State */}
                  {sent ? (
                    <div
                      role="status"
                      className="flex flex-col items-center justify-center text-center py-6 gap-3"
                    >
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-xl text-green-600"
                      >
                        ✓
                      </div>
                      <p className="text-base font-semibold text-gray-900">
                        You&apos;re all set!
                      </p>
                      <p className="text-sm text-gray-500">{successNote}</p>
                    </div>
                  ) : (
                    <form
                      id="contact-form"
                      aria-labelledby="form-heading"
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-2 [@media(min-height:760px)]:gap-3 [@media(min-height:860px)]:gap-4"
                    >
                      <p
                        id="form-heading"
                        className="text-xs [@media(min-height:760px)]:text-sm font-medium text-black leading-tight"
                      >
                        Tell us about your vision
                      </p>

                      {/* Name + Email Row */}
                      <div className="grid grid-cols-2 gap-2">
                        <label htmlFor="contact-name" className="sr-only">
                          Full name
                        </label>
                        <input
                          id="contact-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                        <label htmlFor="contact-email" className="sr-only">
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>

                      {/* Message Textarea */}
                      <div>
                        <label htmlFor="contact-message" className="sr-only">
                          What are you looking to build or improve?
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          placeholder="What are you looking to build or improve..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className={`${INPUT_CLASS} h-14 [@media(min-height:760px)]:h-20 [@media(min-height:860px)]:h-24 resize-none`}
                        />
                      </div>

                      {/* Service Tags */}
                      <fieldset className="flex flex-col gap-1.5 border-0 p-0 m-0">
                        <legend className="text-xs [@media(min-height:760px)]:text-sm font-medium text-black mb-1 leading-tight">
                          I need help with...
                        </legend>
                        <div className="flex flex-wrap gap-1.5">
                          {SERVICES.map((service) => {
                            const isSelected = selected.includes(service);
                            return (
                              <button
                                key={service}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => toggleService(service)}
                                className={`text-[11px] sm:text-xs font-medium px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 leading-tight ${
                                  isSelected
                                    ? "bg-gray-100 text-black border-black"
                                    : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                                }`}
                              >
                                {service}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Error feedback */}
                      {error && (
                        <p
                          role="alert"
                          aria-live="assertive"
                          className="text-xs font-medium text-red-600 leading-tight"
                        >
                          {error}
                        </p>
                      )}

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={sending}
                        className="w-full bg-black text-white text-sm font-semibold py-2 [@media(min-height:760px)]:py-2.5 [@media(min-height:860px)]:py-3 rounded-2xl hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-colors disabled:opacity-60"
                      >
                        {sending ? "Sending..." : "Send my message"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
