import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/properties/property.repository";
import {
  consumeLeadSubmissionLimit,
  getLeadRateLimitRetryAfter,
} from "@/lib/leads/lead.repository";
import {
  createAdminSession,
  getAdminCookieOptions,
  getClientIdentifier,
  getSessionCookieName,
  isSameOrigin,
  LeadConfigurationError,
  verifyAdminCredentials,
} from "@/lib/leads/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 8_192) {
    return NextResponse.json({ error: "Invalid sign-in request." }, { status: 413 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "The lead dashboard is unavailable until a database is configured." },
      { status: 503 }
    );
  }

  try {
    const allowed = await consumeLeadSubmissionLimit(
      getClientIdentifier(request),
      "admin"
    );
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many sign-in attempts. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(getLeadRateLimitRetryAfter()) },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid sign-in request." }, { status: 400 });
    }

    if (typeof body !== "object" || body === null) {
      return NextResponse.json({ error: "Invalid sign-in request." }, { status: 400 });
    }

    const credentials = body as { username?: unknown; password?: unknown };
    if (
      typeof credentials.username !== "string" ||
      typeof credentials.password !== "string" ||
      credentials.username.length > 120 ||
      credentials.password.length > 256 ||
      !verifyAdminCredentials(credentials.username, credentials.password)
    ) {
      return NextResponse.json(
        { error: "The username or password is incorrect." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ message: "Signed in." });
    response.cookies.set(
      getSessionCookieName(),
      createAdminSession(),
      getAdminCookieOptions()
    );
    return response;
  } catch (error) {
    if (error instanceof LeadConfigurationError) {
      console.error("[admin.session] Contact authentication is not configured:", error.message);
      return NextResponse.json(
        { error: "Admin sign-in is not configured yet." },
        { status: 503 }
      );
    }
    console.error("[admin.session] Sign-in failed:", error);
    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const response = NextResponse.json({ message: "Signed out." });
  response.cookies.set(getSessionCookieName(), "", {
    ...getAdminCookieOptions(),
    maxAge: 0,
  });
  return response;
}
