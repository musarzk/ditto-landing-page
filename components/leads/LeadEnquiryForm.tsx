"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type LeadAttribution = {
  propertySlug?: string;
  referralCode?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  campaignCode?: string;
};

type PropertyOption = {
  value: string;
  label: string;
};

export function LeadEnquiryForm({
  properties,
  attribution = {},
}: {
  properties: PropertyOption[];
  attribution?: LeadAttribution;
}) {
  const [pending, setPending] = useState(false);
  const [response, setResponse] = useState("");
  const [failed, setFailed] = useState(false);
  const campaignCode =
    attribution.utmCampaign?.trim() || attribution.campaignCode?.trim() || "";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setResponse("");
    setFailed(false);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const result = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          utmSource: attribution.utmSource,
          utmMedium: attribution.utmMedium,
          utmCampaign: campaignCode || undefined,
          consent: formData.get("consent") === "on",
        }),
      });
      const body = (await result.json()) as { message?: string; error?: string };
      if (!result.ok) {
        throw new Error(body.error || "We could not submit your enquiry.");
      }

      form.reset();
      setResponse(body.message || "Your enquiry has been received.");
    } catch (error) {
      setFailed(true);
      setResponse(
        error instanceof Error
          ? error.message
          : "We could not submit your enquiry. Please try again."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-x-4 gap-y-2 md:grid-cols-2">
        <label className="block text-sm font-semibold text-charcoal">
          Full name <span aria-hidden="true">*</span>
          <Input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            className="mt-1 h-10 text-sm focus:border-lightgrey-border focus:outline-none focus:ring-0"
          />
        </label>

        <label className="block text-sm font-semibold text-charcoal">
          Email address <span aria-hidden="true">*</span>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="mt-1 h-10 text-sm focus:border-lightgrey-border focus:outline-none focus:ring-0"
          />
        </label>

        <label className="block text-sm font-semibold text-charcoal">
          Phone number <span aria-hidden="true">*</span>
          <Input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={32}
            className="mt-1 h-10 text-sm focus:border-lightgrey-border focus:outline-none focus:ring-0"
          />
        </label>

        <label className="block text-sm font-semibold text-charcoal">
          Property of interest <span aria-hidden="true">*</span>
          <select
            name="propertyOfInterest"
            required
            defaultValue={
              properties.some(
                (property) => property.value === attribution.propertySlug
              )
                ? attribution.propertySlug
                : ""
            }
            className="mt-1 h-10 w-full rounded-md border border-lightgrey-border bg-white px-3 text-sm font-normal text-charcoal focus:border-lightgrey-border focus:outline-none focus:ring-0"
          >
            <option value="" disabled>
              Select a property
            </option>
            <option value="general">General enquiry / not sure yet</option>
            {properties.map((property) => (
              <option key={property.value} value={property.value}>
                {property.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-semibold text-charcoal">
          Referral code{" "}
          <span className="font-normal text-charcoal-muted">(optional)</span>
          <Input
            name="referralCode"
            defaultValue={attribution.referralCode?.slice(0, 64)}
            autoComplete="off"
            maxLength={64}
            pattern="[A-Za-z0-9_-]*"
            className="mt-1 h-10 w-full max-w-[16rem] text-sm focus:border-lightgrey-border focus:outline-none focus:ring-0"
          />
        </label>

        {campaignCode && (
          <label className="block text-sm font-semibold text-charcoal">
            Campaign code
            <Input
              name="utmCampaign"
              defaultValue={campaignCode}
              readOnly
              className="mt-1 h-10 w-full max-w-[16rem] bg-lightgrey text-sm text-charcoal-muted focus:border-lightgrey-border focus:outline-none focus:ring-0"
            />
          </label>
        )}
      </div>

      <label className="block text-sm font-semibold text-charcoal">
        Message <span className="font-normal text-charcoal-muted">(optional)</span>
        <textarea
          name="message"
          rows={2}
          maxLength={2000}
          className="mt-1 min-h-16 w-full rounded-md border border-lightgrey-border bg-white px-3 py-2 text-sm font-normal text-charcoal placeholder:text-charcoal-subtle focus:border-lightgrey-border focus:outline-none focus:ring-0"
          placeholder="Tell us anything else about your enquiry."
        />
      </label>

      <div
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal-muted">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-navy focus:outline-none focus:ring-0"
        />
        <span>
          I agree that Ditto Group may use these details to respond to my
          enquiry. <span aria-hidden="true">*</span>
        </span>
      </label>

      {response && (
        <p
          role={failed ? "alert" : "status"}
          className={
            failed
              ? "text-base font-medium text-red-700"
              : "text-base font-medium text-emerald-800"
          }
        >
          {response}
        </p>
      )}

      <div className="flex justify-center">
        <Button
          type="submit"
          size="md"
          className="h-10 w-full max-w-[16rem] px-6 text-sm hover:-translate-y-0.5 hover:bg-navy-900 hover:shadow-md sm:w-auto sm:min-w-[12rem]"
          disabled={pending}
        >
          {pending ? "Sending enquiry..." : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
