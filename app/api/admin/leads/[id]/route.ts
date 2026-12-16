import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { leadUpdateSchema } from "@/lib/leads/lead.schema";
import { updateLead } from "@/lib/leads/lead.repository";
import {
  getSessionCookieName,
  LeadConfigurationError,
  verifyAdminSession,
  isSameOrigin,
} from "@/lib/leads/security";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  try {
    const cookieStore = await cookies();
    if (!verifyAdminSession(cookieStore.get(getSessionCookieName())?.value)) {
      return NextResponse.json({ error: "Sign-in required." }, { status: 401 });
    }

    const parsed = leadUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid lead update." }, { status: 400 });
    }

    const { id } = await params;
    const lead = await updateLead(id, parsed.data);
    return NextResponse.json({ lead });
  } catch (error) {
    if (error instanceof LeadConfigurationError) {
      return NextResponse.json({ error: "Admin sign-in is not configured." }, { status: 503 });
    }
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    console.error("[admin.leads] Failed to update a lead:", error);
    return NextResponse.json(
      { error: "Unable to update this enquiry right now." },
      { status: 500 }
    );
  }
}
