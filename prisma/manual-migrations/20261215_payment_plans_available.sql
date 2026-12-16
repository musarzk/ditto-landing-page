-- Add per-property control for approved payment-plan information.
ALTER TABLE IF EXISTS public."Property"
  ADD COLUMN IF NOT EXISTS "paymentPlansAvailable" BOOLEAN NOT NULL DEFAULT true;
