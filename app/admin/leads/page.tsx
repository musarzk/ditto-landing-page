import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminLeadDashboard } from "@/components/leads/AdminLeadDashboard";
import { isDatabaseConfigured } from "@/lib/properties/property.repository";
import {
  getSessionCookieName,
  LeadConfigurationError,
  verifyAdminSession,
} from "@/lib/leads/security";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Lead management",
  robots: { index: false, follow: false },
};

export default async function AdminLeadsPage() {
  if (!isDatabaseConfigured()) {
    return (
      <section className="container py-16">
        <h1 className="font-heading text-2xl font-bold text-navy">
          Lead management is not configured
        </h1>
        <p className="mt-3 max-w-2xl text-charcoal-muted">
          Configure the PostgreSQL database and contact administrator
          environment variables before using this dashboard.
        </p>
      </section>
    );
  }

  try {
    const cookieStore = await cookies();
    if (!verifyAdminSession(cookieStore.get(getSessionCookieName())?.value)) {
      redirect("/admin/login");
    }
  } catch (error) {
    if (error instanceof LeadConfigurationError) {
      return (
        <section className="container py-16">
          <h1 className="font-heading text-2xl font-bold text-navy">
            Lead management is not configured
          </h1>
          <p className="mt-3 max-w-2xl text-charcoal-muted">
            Set the server-only contact administrator credentials and a session
            secret to enable sign-in.
          </p>
        </section>
      );
    }
    throw error;
  }

  return (
    <section className="container py-10 md:py-14">
      <AdminLeadDashboard />
    </section>
  );
}
