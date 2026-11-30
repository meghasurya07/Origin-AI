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

// ── POST handler ──────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // Rate limit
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

    // Validate required fields
    const { firstName, lastName, email, company, country, jobTitle, industry, orgSize } = body;

    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !company?.trim() || !country?.trim() || !jobTitle?.trim() || !industry?.trim() || !orgSize?.trim()) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Insert into Supabase
    const { error } = await supabase.from("demo_requests").insert({
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      country: country.trim(),
      job_title: jobTitle.trim(),
      phone: body.phone?.trim() || null,
      industry: industry.trim(),
      org_size: orgSize.trim(),
      use_case: body.useCase?.trim() || null,
      marketing_consent: body.consent ?? false,
      ip_address: ip,
      user_agent: request.headers.get("user-agent") || null,
      submitted_at: new Date().toISOString(),
    });

    if (error) {
      console.error("Supabase insert error:", error);

      // Handle duplicate email
      if (error.code === "23505") {
        return NextResponse.json(
          { message: "You have already submitted a request. We will be in touch." },
          { status: 200 }
        );
      }

      return NextResponse.json(
        { error: "Failed to submit. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Demo request submitted successfully." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
