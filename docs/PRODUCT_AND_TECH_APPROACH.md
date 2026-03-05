# House Intelligence Lagos — Product & Tech Approach

## The problem

In Lagos, house hunters often pay **inspection fees** to agents before viewing a property. After visiting, they discover deal-breakers they could have known upfront:

- No or unreliable water
- Bad roads, inaccessible area
- Unclean or unsafe environment
- Rooms/kitchen too small
- No prepaid meter (or unclear billing)
- Current tenants still in (occupancy unclear)

**Goal:** Give people enough information **from their phone** so they can decide whether a property is worth visiting (and paying an inspection fee) before they go.

---

## Feature → How we achieve it

| What you want | How we can achieve it | Data / tech |
|---------------|------------------------|-------------|
| **Search by address** | Geocode address (Lagos) → unique property ID; normalize variations (Lekki Phase 1, etc.) | Geocoding API (Google, Mapbox, or local), optional address normalization |
| **Recent pictures** | (1) User-uploaded photos per address. (2) Optional: street-level imagery if available. | **UGC** (primary): tenants, agents, past viewers upload. **APIs**: Google Street View / Mapillary if Lagos coverage exists. |
| **Heat map / “are people still inside?”** | (1) **User-reported**: “Currently occupied” / “Vacant” with date. (2) **Inference**: listings marked “available from [date]”. (3) **Optional later**: satellite/thermal (expensive, complex). | Start with **UGC + listing dates**; avoid thermal/satellite occupancy in MVP. |
| **Dimensions of spaces** | (1) **User-submitted**: landlord/agent/tenant enters room sizes (sq m or dimensions). (2) **Optional later**: AI from photos (estimate room size from images—experimental). | **Structured data** (forms); later: CV model trained on room photos + known dimensions. |
| **Recent road / area view** | Street-level imagery for the address. | **Google Street View API** or **Mapillary**; fallback to **user-uploaded** “road/street” photos for that area. |
| **Repository of what people said** | Reviews and tips per property/address: water, security, noise, cleanliness, landlord behavior, prepaid meter. | **UGC**: reviews, ratings, tags. Moderation + optional verification (e.g. “visited in last 6 months”). |
| **Prepaid meter detection** | (1) **User-reported**: “Has prepaid meter” yes/no. (2) **Optional**: photo upload → simple image label (e.g. “prepaid meter visible”). | **UGC** (primary); later: small **image classifier** (prepaid meter vs not) on uploads. |
| **Water, environment, etc.** | Structured tags + free-text reviews: “No water”, “Dirty environment”, “Quiet area”, etc. | **UGC**: checkboxes/tags + review text; aggregate into “Property highlights / issues”. |

---

## What we’re NOT relying on (for now)

- **Satellite/thermal “occupancy”** — costly and complex; UGC + listing dates are enough for v1.
- **Fully automatic dimensioning** — nice later; start with user-submitted or agent-submitted dimensions.
- **Real-time everything** — “Recent” = last 12 months or “last updated” date; we don’t need live feeds on day one.

---

## Phased roadmap

### Phase 1 — MVP: “Know before you go”

**Focus:** Address search + **user-generated** intelligence.

1. **Address search**
   - User enters address (e.g. “Lekki Phase 1, Block 12, Flat 3”).
   - Geocode and normalize → one “property” or “listing” record per place.
   - Show a **property page** for that address.

2. **Property page contents**
   - **Photos:** Uploaded by users/agents (with date and “verified visit” optional).
   - **Reviews & tips:** Text + simple tags (water, security, noise, cleanliness, prepaid meter, road condition, etc.).
   - **Basic facts (user-submitted):**
     - Prepaid meter: Yes / No / Unknown
     - Occupancy: “Reported vacant on [date]” / “Reported occupied” / Unknown
     - Room/kitchen size (if provided): e.g. “Living room ~20 sq m”, “Kitchen small”
   - **Road/area:** Link to Street View if available; else “Street photo” uploads from users.

3. **Who supplies data**
   - Past or current tenants, agents, or anyone who has visited can submit.
   - Optional: “I visited on [date]” to give recency.

**Tech:** Next.js app, DB (e.g. Postgres) for properties + reviews + photos, file storage (e.g. S3 or Vercel Blob) for images, simple auth (e.g. “Submit as guest” or email).

---

### Phase 2 — Richer data & trust

1. **Dimensions**
   - Form for landlord/agent/tenant: room-by-room dimensions or sq m.
   - Display as “Living room: ~20 sq m”, “Kitchen: small/medium/large” or exact.

2. **“Recent” road view**
   - Integrate Street View / Mapillary by coordinates; show “Last updated” from provider.
   - User-uploaded “road condition” photos with date.

3. **Occupancy**
   - “Reported vacant since [date]” from agents or users.
   - Optional: scrape or partner for “available from” dates from listings (if legal/ToS compliant).

4. **Trust**
   - “Verified visit” badge (e.g. proof of address or agent verification).
   - Moderation for reviews and photos.

---

### Phase 3 — Smarter defaults (optional)

1. **Prepaid meter from photo**
   - When user uploads a “meter” photo, run a small image model: “Prepaid meter detected: Yes/No.”
   - Still keep user override.

2. **Room size from photos**
   - Experimental: estimate room size from photos (needs training data or existing dimensions to learn from).

3. **Heat map**
   - Map of area with “vacancy likelihood” or “last reported vacant” by building/block, from UGC + listing data (no thermal).

---

## Tech stack (recommended for Phase 1)

| Layer | Suggestion |
|-------|------------|
| **Frontend** | Next.js (App Router), React, Tailwind — already in place |
| **Backend** | Next.js API routes or separate Node API; consider tRPC or REST |
| **Database** | Postgres (Vercel Postgres, Supabase, or Neon) — properties, reviews, dimensions, tags |
| **Auth** | NextAuth or Supabase Auth — optional for MVP; can start with “submit as guest” + email |
| **Images** | Vercel Blob or S3 — upload and serve property/street photos |
| **Maps / Geocoding** | Mapbox or Google Maps — geocode Lagos addresses, show pin; optional Street View |
| **Search** | Postgres full-text on address + area; later Algolia/Typesense if needed |

---

## Data model (high level)

- **Property** — id, normalized_address, raw_address, lat, lng, created_at, updated_at.
- **PropertyFact** — property_id, key (e.g. `prepaid_meter`, `occupancy_status`), value, source (user_id or “scrape”), date.
- **Review** — property_id, user_id (optional), text, visit_date, created_at.
- **ReviewTag** — review_id, tag (e.g. `water`, `security`, `prepaid_meter`, `road_condition`).
- **Photo** — property_id, url, caption, kind (e.g. `exterior`, `room`, `kitchen`, `street`, `meter`), uploaded_at, uploaded_by.
- **Dimension** — property_id, room_name (e.g. `living_room`, `kitchen`), value_sqm or value_text (e.g. “small”), source.

---

## How we achieve “everything from your phone”

- **Search** → Address in app → geocode → property page.
- **Pictures** → From users/agents; “recent” = sort by date; show “Last photo: 2 months ago”.
- **Heat map / occupancy** → “Reported vacant/occupied on [date]” from UGC + listing date; show on map later.
- **Dimensions** → User/agent submitted; show on property page.
- **Road** → Street View link or user “street” photos with date.
- **What people said** → Reviews + tags; filter by tag (e.g. “water”, “prepaid meter”).
- **Prepaid meter** → User-reported first; later assist with photo-based detection.

This keeps the first version buildable and focused on **user-generated intelligence** and **structured facts**, with optional AI/automation added in later phases when you have data and budget.
