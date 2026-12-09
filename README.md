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
- Leave `landSize`, `floorArea`, or `paymentInfo` as `null` when verified figures are unavailable (renders `"Information Coming Soon"` or enquiry prompt).
- Set `published: false` to hide a record from all public listings, search results, sitemaps, and `/properties/[slug]`.

### PostgreSQL + Prisma Production Mode
1. Provision a PostgreSQL database and set `DATABASE_URL` in `.env` / Vercel project environment variables.
2. Push the schema and seed initial records:
   ```bash
   npm run db:push
   npm run db:seed
   ```
3. `lib/properties/property.repository.ts` automatically routes all queries to `lib/properties/prisma.adapter.ts` whenever `DATABASE_URL` is set.

## Image Configuration (Cloudinary)

1. Upload verified property photographs to Cloudinary.
2. Update each `PropertyImage.imageUrl` to the `https://res.cloudinary.com/<cloud_name>/...` URL and set `isPlaceholder: false`.
3. `next.config.ts` is pre-configured to allow `res.cloudinary.com` images via `next/image`.

## Deployment (Vercel)

- Connect this GitHub repository to Vercel.
- Configure environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_PHONE`, `DATABASE_URL`, etc.).
- `vercel.json` runs `prisma generate && next build` automatically.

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
