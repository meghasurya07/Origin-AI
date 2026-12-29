import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// ── Supabase client (server-side, uses service role if available) ──────
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

// ── Rate limiting (simple in-memory, per IP) ──────────────────────────
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT = 5; // max requests
const RATE_WINDOW = 600_000; // 10 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip)?.filter((t) => now - t < RATE_WINDOW) || [];
  if (timestamps.length >= RATE_LIMIT) return true;
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function cleanOptionalText(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

// ── POST handler ──────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    const firstName = cleanOptionalText(body.firstName);
    const lastName = cleanOptionalText(body.lastName);
    const fullName =
      cleanOptionalText(body.fullName) ??
      cleanOptionalText(body.name) ??
      ([firstName, lastName].filter(Boolean).join(" ") || null);
    const email = cleanOptionalText(body.email);

    if (!fullName || !email) {
      return NextResponse.json(
        { error: "Please enter your name and email address." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const rawServices = Array.isArray(body.services)
      ? body.services
      : Array.isArray(body.selected)
        ? body.selected
        : [];
    const services = rawServices
      .filter((item: unknown): item is string => typeof item === "string" && item.trim().length > 0)
      .map((item: string) => item.trim());

    const useCase =
      cleanOptionalText(body.message) ?? cleanOptionalText(body.useCase);

    const { error } = await supabase.from("demo_requests").insert({
      full_name: fullName,
      first_name: firstName,
      last_name: lastName,
      email: email.toLowerCase(),
      company: cleanOptionalText(body.company),
      country: cleanOptionalText(body.country),
      job_title: cleanOptionalText(body.jobTitle),
      phone: cleanOptionalText(body.phone),
      industry: cleanOptionalText(body.industry),
      org_size: cleanOptionalText(body.orgSize),
      use_case: useCase,
      services,
      marketing_consent: Boolean(body.consent),
      ip_address: ip,
      user_agent: request.headers.get("user-agent") || null,
      submitted_at: new Date().toISOString(),
    });

    if (error) {
      console.error("Supabase insert error:", error);

      // Handle duplicate email gracefully
      if (error.code === "23505") {
        return NextResponse.json(
          { message: "We already have your inquiry and will follow up shortly." },
          { status: 200 }
        );
      }

      return NextResponse.json(
        { error: "Failed to submit. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Message sent successfully." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
