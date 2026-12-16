import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || undefined);

export const leadSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(32)
    .regex(/^[+()\d.\-\s]+$/)
    .refine((value) => (value.match(/\d/g)?.length ?? 0) >= 7),
  email: z.string().trim().email().max(254),
  propertyOfInterest: z.string().trim().min(1).max(120),
  message: optionalText(2000),
  referralCode: z
    .string()
    .trim()
    .max(64)
    .regex(/^[A-Za-z0-9_-]*$/)
    .optional()
    .transform((value) => value || undefined),
  referrerName: optionalText(120),
  referrerPhone: optionalText(32),
  utmSource: optionalText(120),
  utmMedium: optionalText(120),
  utmCampaign: optionalText(160),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export const leadUpdateSchema = z
  .object({
    status: z
      .enum(["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "LOST"])
      .optional(),
    assignedTo: z
      .union([z.string().trim().min(1).max(120), z.literal("")])
      .optional(),
  })
  .refine((value) => value.status !== undefined || value.assignedTo !== undefined);

export type LeadSubmission = z.infer<typeof leadSubmissionSchema>;
export type LeadUpdate = z.infer<typeof leadUpdateSchema>;
