import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/properties/property.repository";
import { leadSubmissionSchema } from "@/lib/leads/lead.schema";
import {
  consumeLeadSubmissionLimit,
  createLead,
  getLeadRateLimitRetryAfter,
  InvalidLeadPropertyError,
} from "@/lib/leads/lead.repository";
import {
  getClientIdentifier,
  LeadConfigurationError,
} from "@/lib/leads/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Enquiry submissions are temporarily unavailable." },
      { status: 503 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) {
    return NextResponse.json(
      { error: "The enquiry is too large to submit." },
      { status: 413 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit a valid enquiry form." },
      { status: 400 }
    );
  }

  const parsed = leadSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the required fields and consent checkbox.",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const allowed = await consumeLeadSubmissionLimit(
      getClientIdentifier(request),
      "public"
    );
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many enquiries were submitted. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(getLeadRateLimitRetryAfter()) },
        }
      );
    }

    let landingPage: string | null = null;
    const referer = request.headers.get("referer");
    if (referer) {
      try {
        const refererUrl = new URL(referer);
        if (refererUrl.origin === new URL(request.url).origin) {
          landingPage = refererUrl.pathname;
        }
      } catch {
        landingPage = null;
      }
    }

    const lead = await createLead(parsed.data, landingPage);
    return NextResponse.json(
      {
        message: "Thank you. Your enquiry has been received.",
        id: lead.id,
        possibleDuplicate: lead.possibleDuplicate,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof InvalidLeadPropertyError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (error instanceof LeadConfigurationError) {
      console.error("[leads.api] Contact security is not configured:", error.message);
      return NextResponse.json(
        { error: "Enquiry submissions are not configured yet." },
        { status: 503 }
      );
    }
    console.error("[leads.api] Failed to save an enquiry:", error);
    return NextResponse.json(
      { error: "We could not save your enquiry. Please try again later." },
      { status: 500 }
    );
  }
}
