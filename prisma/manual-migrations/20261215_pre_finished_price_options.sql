-- Apply to an existing PostgreSQL database before running `prisma db push`.
-- This preserves existing Property rows and adds an empty price-options array.
DO $$
BEGIN
  IF to_regtype('public."PropertyCategory"') IS NOT NULL
     AND EXISTS (
       SELECT 1
       FROM pg_enum e
       JOIN pg_type t ON t.oid = e.enumtypid
       JOIN pg_namespace n ON n.oid = t.typnamespace
       WHERE n.nspname = 'public'
         AND t.typname = 'PropertyCategory'
         AND e.enumlabel = 'SEMI_FINISHED'
     ) THEN
    IF EXISTS (
      SELECT 1
      FROM pg_enum e
      JOIN pg_type t ON t.oid = e.enumtypid
      JOIN pg_namespace n ON n.oid = t.typnamespace
      WHERE n.nspname = 'public'
        AND t.typname = 'PropertyCategory'
        AND e.enumlabel = 'PRE_FINISHED'
    ) THEN
      RAISE EXCEPTION 'PropertyCategory contains both SEMI_FINISHED and PRE_FINISHED';
    END IF;

    ALTER TYPE public."PropertyCategory"
      RENAME VALUE 'SEMI_FINISHED' TO 'PRE_FINISHED';
  END IF;
END $$;

ALTER TABLE IF EXISTS public."Property"
  ADD COLUMN IF NOT EXISTS "priceOptions" JSONB NOT NULL DEFAULT '[]'::jsonb;
