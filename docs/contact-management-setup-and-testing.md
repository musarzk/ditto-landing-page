# Contact Management Setup and Testing Guide

This guide covers the contact/referral MVP on branch
`feature/ditto-contact-referral-mvp`. It explains what to configure, how to
open each page, and how to verify the workflow without using real customer
information.

## What you need

- Node.js 18.18 or newer and the project dependencies.
- A PostgreSQL database dedicated to local testing, staging, or production.
- One administrator username and a strong password.
- A private session-signing secret.

The enquiry form and admin dashboard require PostgreSQL. They do not save lead
data to local files. Do not use a production database for the first test.

## 1. Check out the feature branch

From the project directory in PowerShell:

```powershell
git branch --show-current
git switch feature/ditto-contact-referral-mvp
```

If dependencies are not installed yet:

```powershell
npm install
```

## 2. Configure local environment variables

Create `.env.local` from the template only if you do not already have one:

```powershell
if (-not (Test-Path .env.local)) {
  Copy-Item .env.example .env.local
} else {
  Write-Host ".env.local already exists. Edit it without replacing your existing values."
}
```

Edit `.env.local` and set these server-side values:

| Variable | What to set |
| --- | --- |
| `DATABASE_URL` | Connection string for a **non-production** PostgreSQL database. |
| `CONTACT_ADMIN_USERNAME` | The single administrator's sign-in name. |
| `CONTACT_ADMIN_PASSWORD` | A strong, unique administrator password. |
| `CONTACT_SESSION_SECRET` | A random secret of at least 32 characters. |
| `NEXT_PUBLIC_SITE_URL` | Keep `http://localhost:3000` for the default local server. |

Generate a session secret locally with Node.js:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Paste the generated value into `CONTACT_SESSION_SECRET` in `.env.local`. Keep
the database URL, password, and session secret private. Never add them to
`NEXT_PUBLIC_*` variables, source files, screenshots, or Git commits. Do not
send credentials in chat.

The other `NEXT_PUBLIC_*` settings in `.env.example` belong to existing site
features such as the public phone and WhatsApp links; they are not required to
submit a lead.

## 3. Prepare the database

With `DATABASE_URL` set to your **test database**, run:

```powershell
npm run db:generate
npm run db:push
```

`db:push` applies the current Prisma schema, which includes both property and
lead tables. It changes the database schema; only run it against a database
you control, and take a backup before applying schema changes to any shared
environment.

### Important: property inventory uses this same database setting

When `DATABASE_URL` is set, existing property pages also switch from the local
TypeScript inventory to PostgreSQL. If this is a new, empty database and you
want the initial property records to appear, review the seed data and then run:

```powershell
npm run db:seed
```

The seed command upserts property records and can update existing records.
Do **not** run it against a database containing managed property content unless
you have reviewed its effects and taken a backup. If the database already has
the correct property records, do not seed it again.

## 4. Start the local site

```powershell
npm run dev
```

The project’s default command uses `http://localhost:3000`. The shared browser
currently has a page open at `http://localhost:3101`; use that address only if
the server on port 3101 is still running. Use the URL printed by the server
terminal if it differs.

After changing `.env.local`, restart the development server so the new
environment values are loaded.

## 5. Test the pages in order

Use clearly fake names, phone numbers, and email addresses. The dashboard does
not currently have a delete/purge control, so use a disposable local database
for test submissions.

### A. Homepage — `/`

Open the site root. Check that:

- The homepage renders normally.
- The “Send an Enquiry” call to action opens `/contact`.
- The footer’s “Send an Enquiry” link also opens `/contact`.
- If you seeded a new database, expected property cards are visible.

### B. Public enquiry form — `/contact`

Open `/contact` and submit a test enquiry with:

- A fake name.
- A valid test email address.
- A valid test phone number containing at least seven digits.
- A published property or “General enquiry / not sure yet”.
- An optional referral code and message.
- The consent checkbox selected.

Expected result: a success confirmation appears and the submission is saved to
PostgreSQL. If the database or contact-management environment is not configured,
the form should show an unavailable/error message rather than pretending it was
saved.

Also verify validation:

- Submit without consent: the browser should require consent.
- Enter an invalid email or phone: the form should prevent submission or the
  API should reject it.
- Leave the hidden anti-spam field empty; it is not a user-facing field.

### C. Referral attribution — `/contact?ref=DEMO_001&utm_source=manual&utm_medium=referral&utm_campaign=local-test`

Open this URL and submit another fake enquiry. Confirm that:

- `DEMO_001` is prefilled as the referral code.
- The submission appears in the admin dashboard with the referral source/code.
- The UTM source, medium, and campaign are retained for export.
- The read-only campaign code is loaded from `lib/leads/campaign.data.ts` and
  saved as the campaign attribution; update that file to change the default.

You can optionally add a referrer name and phone in the form. Use test values.

### D. Possible repeat enquiry

Submit another test enquiry using the same phone number or email as an earlier
test record. A new enquiry is still saved; it is not silently discarded. The
dashboard should mark it as a **Possible repeat enquiry**.

### E. Admin sign-in — `/admin/login`

Open `/admin/login`.

- Incorrect credentials should show an error and should not sign you in.
- The configured username and password should take you to `/admin/leads`.
- Sign-in is limited to five requests per client IP per hour.

The session cookie is HTTP-only, SameSite Strict, and lasts eight hours. It is
marked Secure in production.

### F. Lead dashboard — `/admin/leads`

Open `/admin/leads` while signed out first. It should send you to the sign-in
page. Then sign in and verify:

- Test enquiries appear with their name, phone, message, source, and received
  time.
- Search works for name, phone, email, or referral code.
- Status can be changed to New, Contacted, Qualified, Converted, or Lost.
- “Assigned to” can be set and saved as a team member’s name.
- Referral and possible-repeat indicators appear where applicable.
- Pagination works when there are more than 50 matching enquiries.
- “Export CSV” downloads the matching records. Treat this file as sensitive
  contact information; exports include up to the 10,000 newest matching leads.
- “Sign out” returns you to the sign-in page; reopening `/admin/leads` should
  require signing in again.

### G. Rate-limit behavior

Both public submissions and admin sign-in requests are limited to five per IP
per hour. Avoid testing this repeatedly against a shared or production
environment. The host must provide a trustworthy `x-real-ip` header; if it
does not, requests may be grouped as one client.

## 6. Run project checks

From the project directory:

```powershell
npm run typecheck
npm test -- tests/leads.test.ts
npm run lint
```

Prisma schema validation can be run without connecting to a database:

```powershell
$env:DATABASE_URL = "postgresql://test:test@localhost:5432/ditto"
npx prisma validate
```

No production build is needed for these checks. If Prisma generation reports
an `EPERM` error renaming `query_engine-windows.dll.node`, a Windows process is
holding the generated engine file. Stop the development server you started,
close the process that owns the lock if you can identify it safely, and retry
`npm run db:generate`. Do not terminate an unrelated process.

## 7. Configure the selected hosting provider

Add these values as **server-side environment variables** in the hosting
provider (Vercel, Render, or whichever host is selected):

- `DATABASE_URL`
- `CONTACT_ADMIN_USERNAME`
- `CONTACT_ADMIN_PASSWORD`
- `CONTACT_SESSION_SECRET`
- `NEXT_PUBLIC_SITE_URL` set to the final public site URL

Never prefix the admin credentials or session secret with `NEXT_PUBLIC_`.
Configure `DATABASE_URL` to a persistent PostgreSQL service, not an ephemeral
local file or server filesystem.

Before releasing:

1. Apply the Prisma schema to the intended database from a controlled
   environment after backing it up.
2. Verify the property inventory is present, and seed only if appropriate for
   that database.
3. Configure the database provider’s backup policy and test restoring to a
   non-production database.
4. Have the company approve the full privacy notice, retention period, and
   access/deletion process. This MVP records consent to respond but does not
   automatically purge leads or provide a lead-deletion interface.
5. Add the environment variables, then allow the selected host to build and
   restart/redeploy the application.
6. Repeat the page tests on the deployed staging URL before accepting real
   enquiries.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Form says submissions are unavailable | Confirm `DATABASE_URL` and the contact admin variables are set, `db:push` completed, and the server was restarted. |
| Admin page says it is not configured | Check the database URL, username, password, and that the session secret is at least 32 characters. |
| Admin sign-in succeeds but the dashboard is empty | Confirm the database URL points to the same database used by the app and that the test submission succeeded. |
| Property listings are empty after setting `DATABASE_URL` | The property repository now reads PostgreSQL; verify its records or review whether `npm run db:seed` is appropriate. |
| Sign-in returns “Invalid request origin” | Open the site and sign in from the same origin; check reverse-proxy host/origin forwarding if this occurs on the deployed site. |
| Requests are rate-limited unexpectedly | Confirm the hosting proxy supplies the real client IP as `x-real-ip`; multiple users can otherwise share the fallback bucket. |
