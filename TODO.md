# Owner Asset & Data Checklist (`TODO.md`)

All optional business fields live in [`src/data/business.ts`](./src/data/business.ts). Any field left as `null` is **cleanly hidden** in the live UI so customers never see placeholder boxes or dummy text.

## 1. Business Details to Add in `src/data/business.ts`
- [ ] **`address`**: Exact shop/godown street address in Vijayawada, Andhra Pradesh (including landmark and PIN code).
- [ ] **`gstNumber`**: Official 15-character GSTIN for Durgamalleswara Enterprises.
- [ ] **`googleMapEmbedUrl`**: Google Maps iframe `src` embed URL for the Vijayawada counter location.
- [ ] **`tvsCertificateImage`**: Scanned image path (e.g. `"/images/tvs-certificate.webp"`) of the official TVS Authorised Stockist certificate. Once set, the TVS Certificate Lightbox section renders automatically.
- [ ] **`logoUrl`**: Optional custom brand logo path (if replacing the built-in SVG hex-nut monogram in `src/components/DmeLogo.tsx`).

## 2. Human Language Proofreading
- [ ] Review Telugu (`te`) and Hindi (`hi`) strings marked with `// [PROOFREAD: Telugu]` and `// [PROOFREAD: Hindi]` in:
  - [`src/data/translations.ts`](./src/data/translations.ts)
  - [`src/data/products.ts`](./src/data/products.ts)

## 3. Optional Real Counter / Warehouse Photography
- [ ] Studio/generated images are currently configured in `public/images/products/`. Whenever real shop/stock photographs are taken, drop them into `public/images/products/` and update image paths in `src/data/products.ts`.

## 4. Production Email & Domain Configuration
- [ ] Copy `.env.example` to `.env.local` (or Vercel Environment Variables) and set `NEXT_PUBLIC_SITE_URL` plus `EMAIL_PROVIDER` (`resend` or `smtp`).
