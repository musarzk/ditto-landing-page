# Project Tree

The tree below shows the application source, configuration, tests, and public assets. Generated dependencies and build output such as `node_modules/` and `.next/` are excluded.

```text
ditto-real-estate-ui/
├── app/
│   ├── developments/
│   │   └── page.tsx
│   ├── land/
│   │   └── page.tsx
│   ├── properties/
│   │   ├── [slug]/
│   │   │   ├── not-found.tsx
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── home/
│   │   ├── AboutSection.tsx
│   │   ├── FeaturedProperties.tsx
│   │   ├── HeroImageCarousel.tsx
│   │   ├── HeroSection.tsx
│   │   ├── HomeSearch.tsx
│   │   └── PropertyCategories.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Navbar.tsx
│   │   └── ThemeToggle.tsx
│   ├── properties/
│   │   ├── MobileFilterDrawer.tsx
│   │   ├── PropertyCard.tsx
│   │   ├── PropertyCardReveal.tsx
│   │   ├── PropertyDetails.tsx
│   │   ├── PropertyExplorer.tsx
│   │   ├── PropertyFilters.tsx
│   │   ├── PropertyGallery.tsx
│   │   ├── PropertyGrid.tsx
│   │   ├── PropertyPagination.tsx
│   │   ├── PropertySearch.tsx
│   │   ├── PropertySort.tsx
│   │   └── RelatedProperties.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── Breadcrumb.tsx
│       ├── Button.tsx
│       ├── EmptyState.tsx
│       ├── Input.tsx
│       ├── LoadingSkeleton.tsx
│       └── Select.tsx
├── data/
│   └── properties.ts
├── lib/
│   ├── config/
│   │   └── site.ts
│   ├── properties/
│   │   ├── prisma.adapter.ts
│   │   ├── property.filters.ts
│   │   ├── property.repository.ts
│   │   ├── property.schema.ts
│   │   └── property.types.ts
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   └── images/
│       ├── dittoville-Images/
│       │   ├── dittovilledawaki1.png
│       │   ├── dittovilledawaki2.png
│       │   ├── dittovillegarden1.png
│       │   ├── dittovilleguzape1.png
│       │   ├── dittovillekaura1.png
│       │   ├── dittovillelokogoma1.png
│       │   └── gidanhutu1.png
│       ├── hero-architecture_Images/ (empty)
│       ├── hero-Images/
│       │   ├── hero-interior1.png
│       │   ├── hero-interior2.png
│       │   ├── hero-interior3.png
│       │   ├── hero-interior4.png
│       │   ├── hero-interior5.png
│       │   ├── hero-intro.png
│       │   ├── hero-landscape.png
│       │   └── hero-semid.png
│       ├── properties/
│       │   ├── amazon-heights-1.svg
│       │   ├── amazon-heights-2.svg
│       │   ├── country-home-1.svg
│       │   ├── country-home-2.svg
│       │   ├── diaspora-residence-1.svg
│       │   ├── diaspora-residence-2.svg
│       │   ├── dittoville1.svg
│       │   ├── dittoville-1.svg
│       │   ├── dittoville-2.svg
│       │   ├── emerald-1.svg
│       │   ├── emerald-2.svg
│       │   ├── gidan-hutu-1.svg
│       │   ├── gidan-hutu-2.svg
│       │   ├── metro-villa-1.svg
│       │   └── metro-villa-2.svg
│       ├── ditto-group-foreground-watermark-logo.png
│       ├── ditto-group-logo-contrast.png
│       ├── ditto-group-logo-transparent.png
│       ├── hero-architecture.svg
│       ├── hero-landscape.svg
│       └── hero-residential.svg
├── tests/
│   └── properties.test.ts
├── .env.example
├── .gitignore
├── app.js
├── ENHANCEMENT_ROADMAP.md
├── eslint.config.mjs
├── next.config.ts
├── next-env.d.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── vitest.config.ts
```
