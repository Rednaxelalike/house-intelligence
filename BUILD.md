# Build log — Step by step

We build House Intelligence Lagos in clear steps, keeping high standards (TypeScript, clear types, accessible UI, one source of truth for domain and constants).

---

## Step 1: Foundation (current)

**Goal:** Types, data contract, property page shell, and search → property flow.

**Done:**

1. **Domain types** (`types/property.ts`, `types/index.ts`)
   - `Property`, `PropertyFact`, `Review`, `Photo`, `Dimension`, `PropertyWithDetails`
   - Literal types for fact keys and review tags

2. **Constants** (`lib/constants.ts`)
   - `PROPERTY_FACT_KEYS`, `REVIEW_TAGS`, `PHOTO_KINDS`
   - `FACT_LABELS`, `REVIEW_TAG_LABELS` for UI (no magic strings)

3. **Data layer** (`lib/data.ts`)
   - `PropertyService` interface: `getById(id)`, `resolveAddressToId(address)`
   - Mock implementation: one seed property (`lekki-phase-1`), stub for unknown addresses
   - Ready to swap for Postgres/API later

4. **Slug utility** (`lib/slug.ts`)
   - `addressToSlug(address)` for URL-safe id from address (until geocoding)

5. **Property page** (`app/property/[id]/page.tsx`)
   - Server component; fetches by `id` from route
   - Sections: Quick facts, Space (dimensions), Photos (placeholder), What people said (reviews)
   - Semantic HTML, aria-labelledby, accessible

6. **Home page** (`app/page.tsx`)
   - Form submit → `addressToSlug` → navigate to `/property/[slug]`
   - No more inline “searched address” state; user lands on property page

**How to try:** Run `npm run dev`, search e.g. “Lekki Phase 1” → you should see the property page with mock facts, dimensions, and one review.

---

## Next steps (planned)

- **Step 2:** Persistence — Postgres (or Supabase) schema, migrate mock to DB, keep same `PropertyService` interface.
- **Step 3:** Geocoding — Integrate Mapbox/Google Geocoding for Lagos; normalize address → coordinates; optional map on property page.
- **Step 4:** Add content — Forms for “Add review”, “Add photo”, “Report fact” (with optional auth).
- **Step 5:** Street view / map — Link or embed Street View or Mapillary; user-uploaded street photos.
