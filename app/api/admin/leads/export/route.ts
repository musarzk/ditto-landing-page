import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { buildLeadWhere, parseLeadStatus } from "@/lib/leads/lead.repository";
import { escapeCsvCell } from "@/lib/leads/csv";
import {
  getSessionCookieName,
  LeadConfigurationError,
  verifyAdminSession,
} from "@/lib/leads/security";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    if (!verifyAdminSession(cookieStore.get(getSessionCookieName())?.value)) {
      return NextResponse.json({ error: "Sign-in required." }, { status: 401 });
    }

    const url = new URL(request.url);
    const where = buildLeadWhere(
      (url.searchParams.get("q") || "").slice(0, 120),
      parseLeadStatus(url.searchParams.get("status"))
    );
    const leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 10000,
    });
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Property of interest",
      "Message",
      "Status",
      "Assigned to",
      "Source",
      "Referral code",
      "Referrer name",
      "Referrer phone",
      "Possible duplicate",
      "UTM source",
      "UTM medium",
      "UTM campaign",
      "Landing page",
      "Consent recorded at",
      "Created at",
    ];
    const rows = leads.map((lead) =>
      [
        lead.name,
        lead.phone,
        lead.email,
        lead.propertyOfInterest,
        lead.message,
        lead.status,
        lead.assignedTo,
        lead.source,
        lead.referralCode,
        lead.referrerName,
        lead.referrerPhone,
        lead.possibleDuplicate ? "Yes" : "No",
        lead.utmSource,
        lead.utmMedium,
        lead.utmCampaign,
        lead.landingPage,
        lead.consentAt,
        lead.createdAt,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = [headers.map(escapeCsvCell).join(","), ...rows].join("\r\n");

    return new NextResponse(`\uFEFF${csv}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="ditto-enquiries.csv"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof LeadConfigurationError) {
      return NextResponse.json({ error: "Admin sign-in is not configured." }, { status: 503 });
    }
    console.error("[admin.leads.export] Failed to export leads:", error);
    return NextResponse.json(
      { error: "Unable to export enquiries right now." },
      { status: 500 }
    );
  }
}
