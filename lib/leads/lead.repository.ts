import { LeadStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getRateLimitKey } from "@/lib/leads/security";
import type { LeadSubmission, LeadUpdate } from "@/lib/leads/lead.schema";

const SUBMISSION_LIMIT = 5;
const SUBMISSION_WINDOW_MS = 60 * 60 * 1000;

export class InvalidLeadPropertyError extends Error {
  constructor() {
    super("Select a currently published property or choose a general enquiry.");
    this.name = "InvalidLeadPropertyError";
  }
}

export async function consumeLeadSubmissionLimit(
  identifier: string,
  purpose: "public" | "admin",
  now = new Date()
): Promise<boolean> {
  const bucket = Math.floor(now.getTime() / SUBMISSION_WINDOW_MS);
  const key = getRateLimitKey(`${purpose}:${identifier}`, bucket);
  const expiresAt = new Date((bucket + 1) * SUBMISSION_WINDOW_MS);

  const record = await prisma.$transaction(async (transaction) => {
    await transaction.leadSubmissionLimit.deleteMany({
      where: { expiresAt: { lt: now } },
    });

    return transaction.leadSubmissionLimit.upsert({
      where: { key },
      create: { key, count: 1, expiresAt },
      update: { count: { increment: 1 } },
    });
  });

  return record.count <= SUBMISSION_LIMIT;
}

export function getLeadRateLimitRetryAfter(now = new Date()): number {
  const nextBucket = (Math.floor(now.getTime() / SUBMISSION_WINDOW_MS) + 1) *
    SUBMISSION_WINDOW_MS;
  return Math.max(1, Math.ceil((nextBucket - now.getTime()) / 1000));
}

export async function createLead(
  submission: LeadSubmission,
  landingPage: string | null
) {
  let propertyOfInterest = "General enquiry / not sure yet";
  if (submission.propertyOfInterest !== "general") {
    const property = await prisma.property.findFirst({
      where: { slug: submission.propertyOfInterest, published: true },
      select: { name: true, location: true },
    });
    if (!property) throw new InvalidLeadPropertyError();
    propertyOfInterest = `${property.name} — ${property.location}`;
  }

  const phoneNormalized = submission.phone.replace(/\D/g, "");
  const emailNormalized = submission.email?.toLowerCase();
  const possibleDuplicate = Boolean(
    await prisma.lead.findFirst({
      where: {
        OR: [
          { phoneNormalized },
          ...(emailNormalized ? [{ emailNormalized }] : []),
        ],
      },
      select: { id: true },
    })
  );

  return prisma.lead.create({
    data: {
      name: submission.name,
      phone: submission.phone,
      phoneNormalized,
      email: submission.email,
      emailNormalized,
      propertyOfInterest,
      message: submission.message,
      referralCode: submission.referralCode,
      referrerName: submission.referrerName,
      referrerPhone: submission.referrerPhone,
      utmSource: submission.utmSource,
      utmMedium: submission.utmMedium,
      utmCampaign: submission.utmCampaign,
      landingPage,
      source: submission.referralCode ? "referral" : "website",
      possibleDuplicate,
      consentAt: new Date(),
    },
    select: { id: true, possibleDuplicate: true },
  });
}

export function parseLeadStatus(value: string | null): LeadStatus | undefined {
  if (
    value === "NEW" ||
    value === "CONTACTED" ||
    value === "QUALIFIED" ||
    value === "CONVERTED" ||
    value === "LOST"
  ) {
    return value;
  }
  return undefined;
}

export function buildLeadWhere(search: string, status?: LeadStatus) {
  const query = search.trim();
  return {
    ...(status ? { status } : {}),
    ...(query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" as const } },
            { email: { contains: query, mode: "insensitive" as const } },
            { phone: { contains: query, mode: "insensitive" as const } },
            { referralCode: { contains: query, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };
}

export async function getLeads({
  search,
  status,
  page = 1,
  pageSize = 50,
}: {
  search: string;
  status?: LeadStatus;
  page?: number;
  pageSize?: number;
}) {
  const where = buildLeadWhere(search, status);
  const [leads, total] = await prisma.$transaction([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        propertyOfInterest: true,
        message: true,
        status: true,
        assignedTo: true,
        possibleDuplicate: true,
        referralCode: true,
        referrerName: true,
        referrerPhone: true,
        source: true,
        utmSource: true,
        utmMedium: true,
        utmCampaign: true,
        consentAt: true,
        createdAt: true,
      },
    }),
    prisma.lead.count({ where }),
  ]);
  return { leads, total };
}

export async function updateLead(id: string, update: LeadUpdate) {
  return prisma.lead.update({
    where: { id },
    data: {
      ...(update.status ? { status: update.status } : {}),
      ...(update.assignedTo !== undefined
        ? { assignedTo: update.assignedTo || null }
        : {}),
    },
  });
}
