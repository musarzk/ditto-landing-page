import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/leads/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <section className="container py-16 md:py-24">
      <div className="mx-auto max-w-md rounded-2xl border border-lightgrey-border bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-coolblue">
          Ditto Group
        </p>
        <h1 className="mt-3 font-heading text-2xl font-bold text-navy">
          Lead dashboard sign in
        </h1>
        <p className="mt-2 text-sm text-charcoal-muted">
          Authorized team members only.
        </p>
        <AdminLoginForm />
      </div>
    </section>
  );
}
