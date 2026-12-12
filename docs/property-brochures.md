# Adding individual property PDF brochures

1. Copy the approved PDF into `public/brochures/` and name it with the
   property's existing slug, for example
   `public/brochures/dittoville-terrace-apartments.pdf`.
2. In `data/property-brochures.ts`, add the slug-to-public-path entry:

   ```ts
   "dittoville-terrace-apartments":
     "/brochures/dittoville-terrace-apartments.pdf",
   ```

3. Keep the PDF and mapping entry together when committing. The property's
   detail page will then offer a direct PDF download. Properties without an
   uploaded PDF continue to use the generated print-ready brochure page.

The PDF is served from `public/`; the app does not display its pages inline.
