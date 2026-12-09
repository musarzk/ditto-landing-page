# Ditto Group Website Enhancement Roadmap

## Purpose

This document proposes a practical, phased path to improve the public website's visual quality and motion, then add a secure property-management area for creating and editing listings. It is based on the current Next.js application structure and should be treated as an implementation brief, not as a description of features that already exist.

## Current project baseline

The project is a Next.js 15 App Router and React 19 site, styled with Tailwind CSS and TypeScript. It already has:

- A responsive public homepage, navigation, footer, search, featured-property cards, and company overview.
- Property discovery routes, URL-backed search and filters, pagination, property detail pages, and a manually controlled property image gallery.
- Shared UI components, a Zod property schema, a repository abstraction, and a Prisma/PostgreSQL adapter.
- A local TypeScript inventory used when `DATABASE_URL` is not configured. The project README describes local property records as edited directly in `data/properties.ts`.
- Local SVG architectural illustrations/placeholders, with Cloudinary configured as an allowed image host.
- Tests covering inventory validation, public visibility, search, filtering, pagination, and enquiry links.

The codebase does not currently include an admin route, sign-in flow, authorization policy, property create/update interface, or media-upload workflow. The Prisma model already contains most public listing fields, but a web-based management workflow will require authenticated server-side writes and production database configuration.

## Desired outcomes

1. Make the public site feel more distinctive, polished, trustworthy, and consistent on mobile and desktop.
2. Introduce tasteful hero slides and scroll-triggered reveals without making the site distracting, inaccessible, or slow.
3. Let authorized staff create, update, preview, publish, and manage property listings without editing source files.
4. Preserve the existing public property discovery and SEO behavior while the site evolves.

## Recommended phases

### Phase 0 — Align on content, brand, and operational decisions

**Work**

- Confirm the target audience and primary conversion action (property enquiry, call, or WhatsApp).
- Approve the visual direction: retain the existing blue/navy/gold palette or revise it; define type scale, spacing, button styles, card treatment, and imagery standards.
- Collect approved logos, real property photography, development renders, verified copy, and approved prices/statuses. Replace placeholders only when source material is confirmed.
- Decide who will manage listings, who may publish them, and which authentication provider or identity platform is acceptable.
- Confirm production PostgreSQL availability, image storage ownership, backup expectations, and deployment environment variables.

**Exit criteria**

- A concise design reference and approved content/media set exist.
- Named staff roles and an initial authentication approach are agreed.
- A staging database and media-storage approach are available before management writes are built.

### Phase 1 — Improve the public-site visual experience

**Work**

- Review the homepage hierarchy on mobile and desktop: make the hero message, search, featured inventory, credibility information, and enquiry actions easy to scan.
- Refine spacing, typography, contrast, section backgrounds, card consistency, button states, and responsive breakpoints using the existing Tailwind tokens and reusable components.
- Give property cards a clearer information hierarchy for location, price (including “Contact for Price”), availability, and size; retain the existing link and status semantics.
- Improve the property detail page's gallery, key specifications, verification cues, and enquiry panel so the most decision-relevant information is visible early.
- Replace generic placeholder artwork with approved imagery as it becomes available. Define useful image alt text and consistent crop/aspect-ratio guidance.
- Check keyboard focus, touch target size, color contrast, empty/loading states, and narrow-screen layouts as part of the design pass.

**Exit criteria**

- Homepage, listing, and detail layouts have been reviewed at mobile, tablet, and desktop sizes.
- Key calls to action and property information remain discoverable without relying on animation.
- No placeholder is presented as verified property photography or confirmed property information.

### Phase 2 — Add slides and restrained motion

**Work**

- Add a small hero carousel only if there are enough approved campaigns or developments to justify multiple slides. Keep the existing search and main call to action prominent and available on every slide.
- Provide visible previous/next controls, slide position, keyboard operation, and pause/stop behavior if autoplay is used. Avoid fast automatic rotation; consider disabling autoplay by default.
- Add subtle entrance reveals to selected sections/cards as they enter the viewport, plus restrained hover/focus feedback on interactive elements.
- Reuse the current property gallery interaction model where appropriate rather than adding a second competing carousel experience.
- Respect `prefers-reduced-motion`; provide non-animated states and avoid parallax or movement that interferes with reading or navigation.
- Prefer lightweight CSS/Intersection Observer patterns; add an animation dependency only if the chosen interactions cannot be implemented cleanly with existing tools.

**Exit criteria**

- Slides can be controlled by keyboard, mouse, and touch and do not hide primary navigation or search.
- Motion is brief, non-blocking, and disabled or reduced for users who request reduced motion.
- Verify no layout shift, meaningful performance regression, or animation-related accessibility failure on mobile and desktop.

### Phase 3 — Prepare a secure management foundation

**Work**

- Add a separate, protected management area (for example, `/admin/properties`) with authentication and server-side authorization. Hiding links in the UI is not authorization.
- Define roles such as administrator and editor, including which role can publish or archive records. Deny writes when the user is unauthenticated or lacks the required role.
- Require PostgreSQL for management operations. Keep the existing local inventory useful for public development, but do not imply that source-file editing is a supported staff workflow.
- Add dedicated create/update input schemas in `lib/properties/` instead of reusing the full read-model schema unchanged; validate on the server and return field-level errors.
- Review data constraints and add only fields needed by the approved workflow. Consider a stable audit trail (actor, action, timestamp, changed fields) and an explicit archive strategy before permitting destructive deletes.
- Use Prisma migrations for production schema changes; document staging/production configuration and database backup/restore expectations.

**Exit criteria**

- Protected routes and write operations reject unauthenticated and unauthorized requests.
- A staging deployment can connect to PostgreSQL, apply migrations, and load existing records without changing public visibility.
- Validation and authorization behavior have automated tests.

### Phase 4 — Deliver property listing and edit workflows

**Work**

- Build a management listing page with search, filters, status, draft/published state, last-updated information, and clear create/edit actions.
- Build a create form for the fields required by the existing `Property` model: identity and slug, name/project, descriptions, category/type, location, price/currency, size, availability/development status, features, payment information, SEO fields, featured state, and publication state.
- Build an edit form that loads the current record, validates updates, preserves existing images unless explicitly changed, and handles slug conflicts clearly.
- Provide image upload/selection, ordering, alt text, preview, and removal. Validate file types/size and store media in the agreed managed storage service; do not rely on arbitrary user-provided image URLs as the only media workflow.
- Use clear save/pending/success/error states, unsaved-change protection where appropriate, and server-side persistence through existing repository/Prisma patterns or a dedicated admin service.
- Add preview links for drafts that are not publicly indexed or accessible to anonymous visitors.

**Exit criteria**

- An authorized editor can create and update a draft, including multiple ordered images, and see saved values after reload.
- Invalid data, duplicate slugs, upload failures, and database failures produce clear errors without falsely reporting success.
- Drafts remain absent from public listings, search, detail routes, and sitemap.

### Phase 5 — Publishing, governance, and production readiness

**Work**

- Add an explicit publish/unpublish action with confirmation and a clear indication of its effect on public pages and search indexing.
- Add archive/restore behavior or a confirmed delete policy; avoid accidental permanent deletion from the normal edit flow.
- Ensure changes to title, slug, images, price, availability, and SEO metadata propagate correctly to property details, listings, related links, and sitemap generation.
- Add audit history for who changed/published/archived records if required by the agreed operating model.
- Test role boundaries, validation, image edge cases, visibility transitions, database failure states, and public search behavior.
- Document staff workflows, environment configuration, migrations, backup/restore, and the process for reporting a failed publish or upload.

**Exit criteria**

- Staff can safely draft, preview, publish, unpublish, edit, and archive/restore listings according to their role.
- Public pages expose only published, non-archived inventory and keep current metadata/sitemap behavior.
- Staging acceptance checks and production rollout/rollback steps are complete.

## Suggested management navigation and record lifecycle

```text
/admin/properties              Inventory list
/admin/properties/new          Create draft
/admin/properties/[id]/edit    Update listing
/admin/properties/[id]/preview Preview draft (authorized staff only)

Draft -> Preview -> Publish -> Update / Unpublish -> Archive or Restore
```

The public detail route should continue to use the stable property slug. Admin edit routes should use the database record ID so changing a slug does not break access to the edit form.

## Cross-cutting quality requirements

- **Accessibility:** semantic forms and headings, visible focus, labeled inputs, keyboard-operable controls, meaningful image alternatives, sufficient contrast, and reduced-motion support.
- **Performance:** optimized responsive images, lazy loading below the fold, avoid large animation bundles, and check Core Web Vitals before/after motion changes.
- **Reliability:** server-side validation and authorization, explicit errors, database migrations, and no success-shaped fallback when a write fails.
- **SEO and privacy:** keep drafts private and out of public search/sitemaps; retain canonical metadata and public 404 behavior for unpublished listings.
- **Testing:** extend the existing Vitest coverage for schema/repository behavior and add focused tests for authorization, create/update, publish visibility, and failures. Add browser-level checks for critical management workflows if the project adopts an end-to-end test runner.
- **Operational safety:** use staging first, back up production before schema/data changes, and define a rollback path before enabling staff writes.

## Recommended implementation order

Complete Phase 0 decisions first. Phases 1 and 2 can then improve the public experience without depending on the admin system. Build Phases 3 and 4 against a staging database before exposing the management area to staff. Treat Phase 5 as the release gate for production publishing.

The most important dependencies are approved media/content for the visual refresh, an authentication/role decision for staff access, and a working PostgreSQL plus media-storage environment for persistent property management.
