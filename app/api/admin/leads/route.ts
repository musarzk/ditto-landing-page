import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isDatabaseConfigured } from "@/lib/properties/property.repository";
import { getLeads, parseLeadStatus } from "@/lib/leads/lead.repository";
import {
  getSessionCookieName,
  LeadConfigurationError,
  verifyAdminSession,
} from "@/lib/leads/security";

export const runtime = "nodejs";

async function isAuthorized() {
  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(getSessionCookieName())?.value);
}

export async function GET(request: Request) {
  try {
    if (!(await isAuthorized())) {
      return NextResponse.json({ error: "Sign-in required." }, { status: 401 });
    }
    if (!isDatabaseConfigured()) {
      return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
    }

    const url = new URL(request.url);
    const search = (url.searchParams.get("q") || "").slice(0, 120);
    const status = parseLeadStatus(url.searchParams.get("status"));
    const pageValue = Number(url.searchParams.get("page") || 1);
    const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1;
    const { leads, total } = await getLeads({
      search,
      status,
      page,
      pageSize: 50,
    });

    return NextResponse.json(
      {
        leads,
        total,
        page,
        pageSize: 50,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    if (error instanceof LeadConfigurationError) {
      return NextResponse.json({ error: "Admin sign-in is not configured." }, { status: 503 });
    }
    console.error("[admin.leads] Failed to list leads:", error);
    return NextResponse.json(
      { error: "Unable to load enquiries right now." },
      { status: 500 }
    );
  }
}
