"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "LOST";

type LeadRow = {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  propertyOfInterest: string;
  message: string | null;
  status: LeadStatus;
  assignedTo: string | null;
  possibleDuplicate: boolean;
  referralCode: string | null;
  referrerName: string | null;
  referrerPhone: string | null;
  source: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  consentAt: string;
  createdAt: string;
};

type LeadResponse = {
  leads: LeadRow[];
  total: number;
  page: number;
  pageSize: number;
  error?: string;
};

const statuses: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CONVERTED",
  "LOST",
];

function isLeadStatus(value: string): value is LeadStatus {
  return statuses.some((status) => status === value);
}

function formatStatus(status: LeadStatus) {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function AdminLeadDashboard() {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [query, setQuery] = useState("");
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [assignmentDrafts, setAssignmentDrafts] = useState<Record<string, string>>({});
  const [updating, setUpdating] = useState<string | null>(null);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ q: query, page: String(page) });
    if (statusFilter) params.set("status", statusFilter);
    try {
      const response = await fetch(`/api/admin/leads?${params}`, {
        cache: "no-store",
      });
      const result = (await response.json()) as LeadResponse;
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) throw new Error(result.error || "Unable to load enquiries.");
      setLeads(result.leads);
      setTotal(result.total);
      setPageSize(result.pageSize);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to load enquiries right now."
      );
    } finally {
      setLoading(false);
    }
  }, [page, query, router, statusFilter]);

  useEffect(() => {
    void loadLeads();
  }, [loadLeads]);

  async function updateLead(
    id: string,
    update: { status?: LeadStatus; assignedTo?: string }
  ) {
    setUpdating(id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(update),
      });
      const result = (await response.json()) as { lead?: LeadRow; error?: string };
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) throw new Error(result.error || "Unable to update enquiry.");
      setNotice("Enquiry updated.");
      await loadLeads();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to update enquiry.");
    } finally {
      setUpdating(null);
    }
  }

  function applySearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setQuery(searchText.trim());
  }

  async function signOut() {
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) {
        setError("Unable to sign out. Please try again.");
        return;
      }
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  }

  const exportParams = new URLSearchParams();
  if (query) exportParams.set("q", query);
  if (statusFilter) exportParams.set("status", statusFilter);
  const exportUrl = `/api/admin/leads/export${exportParams.size ? `?${exportParams}` : ""}`;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div>
      <header className="flex flex-col justify-between gap-5 border-b border-lightgrey-border pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-coolblue">
            Ditto Group
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-navy">
            Enquiry management
          </h1>
          <p className="mt-2 text-sm text-charcoal-muted">
            {total.toLocaleString()} matching {total === 1 ? "enquiry" : "enquiries"}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={exportUrl}
            className="inline-flex h-11 items-center justify-center rounded-md border border-lightgrey-border bg-white px-4 text-sm font-semibold text-navy hover:bg-lightgrey"
          >
            Export CSV
          </a>
          <Button type="button" variant="outline" onClick={signOut}>
            Sign out
          </Button>
        </div>
      </header>

      <form
        onSubmit={applySearch}
        className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px_auto]"
      >
        <Input
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search name, phone, email, or referral code"
          aria-label="Search enquiries"
          maxLength={120}
        />
        <select
          value={statusFilter}
          onChange={(event) => {
            setPage(1);
            setStatusFilter(event.target.value);
          }}
          aria-label="Filter by enquiry status"
          className="h-11 rounded-md border border-lightgrey-border bg-white px-3 text-sm text-charcoal focus:border-coolblue focus:outline-none focus:ring-2 focus:ring-coolblue/20"
        >
          <option value="">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {formatStatus(status)}
            </option>
          ))}
        </select>
        <Button type="submit">Search</Button>
      </form>

      {notice && (
        <p role="status" className="mt-4 text-sm font-medium text-emerald-800">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 overflow-x-auto rounded-xl border border-lightgrey-border bg-white">
        <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
          <thead className="bg-lightgrey text-xs uppercase tracking-wide text-charcoal-muted">
            <tr>
              <th className="px-4 py-3">Enquiry</th>
              <th className="px-4 py-3">Property / referral</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Assigned to</th>
              <th className="px-4 py-3">Received</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-lightgrey-border">
            {leads.map((lead) => (
              <tr key={lead.id} className="align-top">
                <td className="max-w-sm px-4 py-4">
                  <p className="font-semibold text-navy">{lead.name}</p>
                  <a className="mt-1 block text-coolblue hover:underline" href={`tel:${lead.phone}`}>
                    {lead.phone}
                  </a>
                  {lead.email && (
                    <a className="block text-coolblue hover:underline" href={`mailto:${lead.email}`}>
                      {lead.email}
                    </a>
                  )}
                  {lead.message && (
                    <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-charcoal-muted">
                      {lead.message}
                    </p>
                  )}
                  {lead.possibleDuplicate && (
                    <span className="mt-2 inline-flex rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-950">
                      Possible repeat enquiry
                    </span>
                  )}
                </td>
                <td className="px-4 py-4 text-charcoal-muted">
                  <p className="font-medium text-charcoal">
                    {lead.propertyOfInterest}
                  </p>
                  <p>{lead.referralCode || lead.source}</p>
                  {lead.referrerName && <p className="mt-1">{lead.referrerName}</p>}
                  {lead.utmCampaign && (
                    <p className="mt-1 text-xs">Campaign: {lead.utmCampaign}</p>
                  )}
                </td>
                <td className="px-4 py-4">
                  <select
                    value={lead.status}
                    disabled={updating === lead.id}
                    onChange={(event) => {
                      if (isLeadStatus(event.target.value)) {
                        void updateLead(lead.id, { status: event.target.value });
                      }
                    }}
                    aria-label={`Status for ${lead.name}`}
                    className="h-10 rounded-md border border-lightgrey-border bg-white px-2 text-sm text-charcoal"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {formatStatus(status)}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-4">
                  <div className="flex min-w-56 gap-2">
                    <Input
                      value={assignmentDrafts[lead.id] ?? lead.assignedTo ?? ""}
                      onChange={(event) =>
                        setAssignmentDrafts((current) => ({
                          ...current,
                          [lead.id]: event.target.value,
                        }))
                      }
                      aria-label={`Assigned team member for ${lead.name}`}
                      maxLength={120}
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={updating === lead.id}
                      onClick={() =>
                        void updateLead(lead.id, {
                          assignedTo: assignmentDrafts[lead.id] ?? lead.assignedTo ?? "",
                        })
                      }
                    >
                      Save
                    </Button>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-xs text-charcoal-muted">
                  {formatDate(lead.createdAt)}
                </td>
              </tr>
            ))}
            {!loading && leads.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-charcoal-muted">
                  No enquiries match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {loading && (
          <p className="border-t border-lightgrey-border px-4 py-3 text-sm text-charcoal-muted" role="status">
            Loading enquiries...
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 text-sm text-charcoal-muted">
        <span>
          Page {page} of {pageCount}
        </span>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page <= 1 || loading}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={page >= pageCount || loading}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
