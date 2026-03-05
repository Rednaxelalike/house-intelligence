/**
 * Constants for property facts and review tags.
 * Use these instead of magic strings across the app.
 */

import type { PropertyFactKey, ReviewTag } from "@/types";

export const PROPERTY_FACT_KEYS: readonly PropertyFactKey[] = [
  "prepaid_meter",
  "occupancy_status",
  "water_supply",
  "road_condition",
] as const;

export const REVIEW_TAGS: readonly ReviewTag[] = [
  "water",
  "security",
  "noise",
  "cleanliness",
  "prepaid_meter",
  "road_condition",
  "landlord",
  "space",
  "other",
] as const;

export const PHOTO_KINDS = [
  "exterior",
  "room",
  "kitchen",
  "bathroom",
  "street",
  "meter",
  "other",
] as const;

export type PhotoKind = (typeof PHOTO_KINDS)[number];

/** Human-readable labels for fact keys */
export const FACT_LABELS: Record<PropertyFactKey, string> = {
  prepaid_meter: "Prepaid meter",
  occupancy_status: "Occupancy",
  water_supply: "Water supply",
  road_condition: "Road condition",
};

/** Human-readable labels for review tags */
export const REVIEW_TAG_LABELS: Record<ReviewTag, string> = {
  water: "Water",
  security: "Security",
  noise: "Noise",
  cleanliness: "Cleanliness",
  prepaid_meter: "Prepaid meter",
  road_condition: "Road condition",
  landlord: "Landlord",
  space: "Space",
  other: "Other",
};
