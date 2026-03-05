/**
 * Domain types for House Intelligence Lagos.
 * Single source of truth for property, reviews, photos, and facts.
 */

export interface Property {
  id: string;
  /** Normalized display address (e.g. "Lekki Phase 1, Block 12, Flat 3") */
  normalizedAddress: string;
  /** Original search/input address */
  rawAddress: string;
  latitude: number | null;
  longitude: number | null;
  createdAt: string; // ISO
  updatedAt: string; // ISO
}

export type PropertyFactKey =
  | "prepaid_meter"
  | "occupancy_status"
  | "water_supply"
  | "road_condition";

export type PrepaidMeterValue = "yes" | "no" | "unknown";
export type OccupancyStatusValue = "vacant" | "occupied" | "unknown";
export type WaterSupplyValue = "reliable" | "unreliable" | "none" | "unknown";
export type RoadConditionValue = "good" | "fair" | "bad" | "unknown";

export interface PropertyFact {
  id: string;
  propertyId: string;
  key: PropertyFactKey;
  value: string;
  /** Optional: who reported (user id or "agent" / "scrape") */
  source: string | null;
  reportedAt: string; // ISO
}

export type ReviewTag =
  | "water"
  | "security"
  | "noise"
  | "cleanliness"
  | "prepaid_meter"
  | "road_condition"
  | "landlord"
  | "space"
  | "other";

export interface Review {
  id: string;
  propertyId: string;
  /** Optional user id; null for anonymous */
  userId: string | null;
  text: string;
  /** Date the reviewer visited (if provided) */
  visitDate: string | null; // ISO date
  tags: ReviewTag[];
  createdAt: string; // ISO
}

export interface Photo {
  id: string;
  propertyId: string;
  url: string;
  caption: string | null;
  kind: "exterior" | "room" | "kitchen" | "bathroom" | "street" | "meter" | "other";
  uploadedAt: string; // ISO
  uploadedBy: string | null;
}

export interface Dimension {
  id: string;
  propertyId: string;
  roomName: string; // e.g. "living_room", "kitchen", "master_bedroom"
  /** Square meters if known */
  valueSqm: number | null;
  /** Free text e.g. "small", "spacious" when exact not available */
  valueText: string | null;
  source: string | null;
  reportedAt: string; // ISO
}

/** Full property with related data for the property page */
export interface PropertyWithDetails extends Property {
  facts: PropertyFact[];
  reviews: Review[];
  photos: Photo[];
  dimensions: Dimension[];
}
