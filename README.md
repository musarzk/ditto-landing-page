# Ditto Group — Real Estate Property Discovery Platform (Phase 1 MVP)

Production-ready Next.js App Router application for **Ditto Group**, refactored from the initial static UI prototype into a modular, database-ready property discovery platform.

## Phase 1 MVP Scope

- **Homepage (`/`)**: Responsive sticky navigation, hero section, keyword/category/location search bar, featured published properties (up to 6), property category discovery cards, corporate overview, conversion CTA, and footer.
- **Property Discovery & Search (`/properties`, `/land`, `/developments`)**: Server-rendered listing pages powered by a shared, Zod-validated search & filter engine across `name`, `projectName`, `location`, and `description`, supporting combined filters (`category`, `location`, `propertyType`, `availability`, `minPrice`, `maxPrice`), sorting (`newest`, `price_asc`, `price_desc`), URL query parameter persistence, pagination, loading skeletons, and empty states.
- **Dynamic Property Details (`/properties/[slug]`)**: Dedicated pages for published properties with interactive image gallery, specifications, verified features, approved payment information (where available), related properties, breadcrumb navigation, WhatsApp enquiry links (pre-filled with the selected property name & location), and telephone enquiry links. Unpublished or missing slugs return `404`.
- **SEO & Quality**: Dynamic metadata, Open Graph tags, canonical URLs, XML sitemap (`/sitemap.xml` for published properties only), `/robots.txt`, and automated Vitest verification tests.

## Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling & UI**: Tailwind CSS, `class-variance-authority`, Lucide React
- **Validation**: Zod
- **Database / ORM**: PostgreSQL + Prisma (`prisma/schema.prisma`), abstracted behind `lib/properties/property.repository.ts` so the app runs against `data/properties.ts` during local development and seamlessly switches to PostgreSQL when `DATABASE_URL` is configured.
- **Images**: Local architectural placeholder SVGs in `public/images/properties/` during development, with Cloudinary (`res.cloudinary.com`) configured in `next.config.ts`.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template and configure official contact details:
   ```bash
   cp .env.example .env.local
   ```
3. Generate the Prisma client:
   ```bash
   npm run db:generate
   ```
4. Run quality checks & tests:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Updating Property Records

### Local Inventory Mode (Default when `DATABASE_URL` is unset)
Edit `data/properties.ts`. Every record is validated against `propertySchema` (`lib/properties/property.schema.ts`).
- Leave `price: null` when verified pricing is unavailable (renders `"Contact for Price"`).
- Use `priceOptions` for multiple labeled price pairs, for example `[{ label: "Option 1", price: 75000000, discount: 60000000 }, { label: "Option 2", price: 120000000, discount: 100000000 }]`. Keep `price` and `discount` synchronized with the first option; property filters and sorting use that primary price. A `discount` is the final promotional price, not the amount saved.
- Leave `landSize`, `floorArea`, or `paymentInfo` as `null` when verified figures are unavailable (renders `"Information Coming Soon"` or enquiry prompt).
- Set `published: false` to hide a record from all public listings, search results, sitemaps, and `/properties/[slug]`.

### PostgreSQL + Prisma Production Mode
1. Provision a PostgreSQL database and set `DATABASE_URL` in `.env` / Vercel project environment variables.
2. For an existing database, run [`prisma/manual-migrations/20261215_pre_finished_price_options.sql`](./prisma/manual-migrations/20261215_pre_finished_price_options.sql) and [`prisma/manual-migrations/20261215_remove_missing_property_images.sql`](./prisma/manual-migrations/20261215_remove_missing_property_images.sql) in its SQL console before pushing the schema. The first renames the existing category value without rewriting property rows and adds the price-options JSON column while preserving existing scalar prices. The second removes only references to local image files that are not present in the repository.
3. Push the schema and seed initial records:
   ```bash
   npm run db:push
   npm run db:seed
   ```
   Re-running the seed upserts known inventory images for existing properties without deleting additional image rows.
4. `lib/properties/property.repository.ts` automatically routes all queries to `lib/properties/prisma.adapter.ts` whenever `DATABASE_URL` is set. Existing database records with no `priceOptions` continue to use their `price` and `discount` values.

## Image Configuration (Cloudinary)

1. Upload verified property photographs to Cloudinary.
2. Update each `PropertyImage.imageUrl` to the `https://res.cloudinary.com/<cloud_name>/...` URL and set `isPlaceholder: false`. Placeholder status defaults to `false`; set it to `true` only for intentional placeholder artwork.
3. `next.config.ts` is pre-configured to allow `res.cloudinary.com` images via `next/image`.

## Deployment (Vercel)

- Connect this GitHub repository to Vercel.
- Configure environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_PHONE`, `DATABASE_URL`, etc.).
- `vercel.json` runs `prisma generate && next build` automatically.

## Contact, Referral & Lead Management

For setup, page-by-page test instructions, and deployment checks, see
[Contact Management Setup and Testing](./docs/contact-management-setup-and-testing.md).

The public enquiry form is available at `/contact`. It requires name,
email, phone, and a published property (or the general-enquiry option), with
optional referral code and message. Referral links can use
`/contact?ref=REFERRAL_CODE&utm_source=partner&utm_medium=referral&utm_campaign=spring`.
Submissions record contact details, consent time, referral and UTM attribution,
and flag possible repeat enquiries without discarding them. Leads are stored
only in PostgreSQL; there is no local-file fallback for personal information.

The protected single-admin dashboard is at `/admin/leads`. It supports searching,
status updates, assignment, and CSV export (up to 10,000 newest matching leads).
Admin credentials are server-only environment variables and must not use a
`NEXT_PUBLIC_` prefix.

Before enabling the feature:

1. Provision PostgreSQL and configure `DATABASE_URL` in the local environment
   and hosting provider.
2. Set `CONTACT_ADMIN_USERNAME` and a strong `CONTACT_ADMIN_PASSWORD`.
3. Generate a signing/rate-limit secret locally and set it as
   `CONTACT_SESSION_SECRET` (minimum 32 characters). For example:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
   ```
4. Apply the Prisma schema and generate the client:
   ```bash
   npx prisma db push
   npm run db:generate
   ```
5. Ensure the hosting proxy supplies a trustworthy `x-real-ip` header. The
   database-backed limiter allows five public submissions and five admin
   sign-in attempts per IP per hour.

No database migration, deployment, or environment configuration is performed
by this change. The form returns an explicit unavailable response until the
database and contact authentication settings are configured.

Configure database-provider backups under the company’s approved retention
policy and test a restore to a non-production database before launch. Treat
downloaded CSV exports as sensitive contact data.

Before launch, have the company approve a complete privacy notice, retention
period, and data access/deletion process. The form currently records explicit
permission to respond to the enquiry, but this implementation does not invent
those legal policies or automatically purge lead records.

## Deployment (cPanel Node.js App)

This application uses dynamic Next.js routes and must run as a Node.js application; uploading it as a static site will not work.

1. In cPanel's **Setup Node.js App**, select Node.js 18.18 or newer (20+ recommended), set the application root to this project, choose the domain/path, and set the startup file to `app.js`.
2. Add the required environment variables in cPanel. Set `NODE_ENV=production` and set `NEXT_PUBLIC_SITE_URL` to the production URL before building. Add `DATABASE_URL` only when using PostgreSQL.
3. In the cPanel terminal, install dependencies and build:
   ```bash
   cd /home/CPANEL_USER/path/to/ditto-real-estate-ui
   npm ci --include=dev
   npm run db:generate
   npm run build
   ```
4. Restart the Node.js application from cPanel. The `start:cpanel` script can also launch `app.js` manually.

If PostgreSQL is enabled, push the Prisma schema and seed records as needed:
```bash
npm run db:push
npm run db:seed
```
