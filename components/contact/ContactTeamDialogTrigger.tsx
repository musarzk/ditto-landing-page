"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { MessageCircle, Phone, X } from "lucide-react";
import { buildTelUrl, buildWhatsAppEnquiryUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/config/site";

interface ContactTeamDialogTriggerProps {
  children: ReactNode;
  className: string;
}

export function ContactTeamDialogTrigger({
  children,
  className,
}: ContactTeamDialogTriggerProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const whatsappUrl = siteConfig.contact.whatsappNumber
    ? buildWhatsAppEnquiryUrl()
    : null;
  const telUrl = buildTelUrl();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (dialogRef.current?.open) dialogRef.current.close();
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function closeDialog() {
    if (dialogRef.current?.open) dialogRef.current.close();
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        className={className}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={closeDialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-lightgrey-border bg-white p-0 text-charcoal shadow-2xl backdrop:bg-navy-950/60"
      >
        <div className="relative p-5 sm:p-7">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close contact options"
            className="absolute right-4 top-4 rounded-md p-1.5 text-charcoal-muted transition-colors hover:bg-lightgrey hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-coolblue">
            Direct Property Enquiry
          </p>
          <h2
            id={titleId}
            className="mt-2 pr-8 font-heading text-xl font-bold text-navy sm:text-2xl"
          >
            Contact our team
          </h2>
          <p
            id={descriptionId}
            className="mt-2 text-sm leading-relaxed text-charcoal-muted"
          >
            Speak with the Ditto Group advisory team about current availability,
            pricing, and documentation.
          </p>

          <div className="mt-5 space-y-3">
            <Link
              href="/contact"
              onClick={closeDialog}
              className="inline-flex h-12 w-full items-center justify-center rounded-md bg-navy px-5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-navy-900 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue focus-visible:ring-offset-2"
            >
              Send Enquiry
            </Link>

            {(whatsappUrl || telUrl) && (
              <div
                className={`grid gap-3 ${whatsappUrl && telUrl ? "grid-cols-2" : ""}`}
              >
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeDialog}
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-md bg-[#128C7E] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#0e7267] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                ) : null}

                {telUrl && (
                  <a
                    href={telUrl}
                    onClick={closeDialog}
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-md border border-navy bg-white px-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coolblue focus-visible:ring-offset-2"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-lightgrey-border pt-4 text-xs leading-relaxed text-charcoal-muted">
            <p>
              <span className="font-semibold text-navy">Office:</span>{" "}
              {siteConfig.contact.officeAddress}
            </p>
            {siteConfig.contact.phoneNumber && (
              <p className="mt-1">
                <span className="font-semibold text-navy">Phone:</span>{" "}
                {siteConfig.contact.phoneNumber}
              </p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
