/**
 * Data layer: interface + mock implementation.
 * Swap the implementation for Postgres/API in a later step.
 */

import type { PropertyWithDetails, Property } from "@/types";

export interface PropertyService {
  /** Get property by id (slug or UUID). Returns null if not found. */
  getById(id: string): Promise<PropertyWithDetails | null>;
  /** Resolve address to a property id (e.g. slug). For now: slug of address. */
  resolveAddressToId(address: string): Promise<string>;
}

/** Create or get property id from address. Mock: use slug. */
async function resolveAddressToId(address: string): Promise<string> {
  const { addressToSlug } = await import("@/lib/slug");
  return addressToSlug(address);
}

/** Mock data for development. Replace with DB calls later. */
const MOCK_PROPERTIES: Record<string, PropertyWithDetails> = {
  "lekki-phase-1": {
    id: "lekki-phase-1",
    normalizedAddress: "Lekki Phase 1, Lagos",
    rawAddress: "Lekki Phase 1",
    latitude: 6.4281,
    longitude: 3.4219,
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-02-01T00:00:00Z",
    facts: [
      {
        id: "f1",
        propertyId: "lekki-phase-1",
        key: "prepaid_meter",
        value: "yes",
        source: "user",
        reportedAt: "2025-02-01T00:00:00Z",
      },
      {
        id: "f2",
        propertyId: "lekki-phase-1",
        key: "occupancy_status",
        value: "vacant",
        source: "user",
        reportedAt: "2025-02-01T00:00:00Z",
      },
      {
        id: "f3",
        propertyId: "lekki-phase-1",
        key: "water_supply",
        value: "reliable",
        source: "user",
        reportedAt: "2025-02-01T00:00:00Z",
      },
      {
        id: "f4",
        propertyId: "lekki-phase-1",
        key: "road_condition",
        value: "good",
        source: "user",
        reportedAt: "2025-02-01T00:00:00Z",
      },
    ],
    reviews: [
      {
        id: "r1",
        propertyId: "lekki-phase-1",
        userId: null,
        text: "Quiet area, good water supply. Landlord is responsive.",
        visitDate: "2025-01-15",
        tags: ["water", "noise", "landlord"],
        createdAt: "2025-02-01T00:00:00Z",
      },
    ],
    photos: [],
    dimensions: [
      {
        id: "d1",
        propertyId: "lekki-phase-1",
        roomName: "living_room",
        valueSqm: 24,
        valueText: null,
        source: "agent",
        reportedAt: "2025-02-01T00:00:00Z",
      },
      {
        id: "d2",
        propertyId: "lekki-phase-1",
        roomName: "kitchen",
        valueSqm: null,
        valueText: "medium",
        source: "agent",
        reportedAt: "2025-02-01T00:00:00Z",
      },
    ],
  },
};

async function getById(id: string): Promise<PropertyWithDetails | null> {
  const existing = MOCK_PROPERTIES[id];
  if (existing) return existing;

  // For any unknown address, return a stub so the page can render
  const now = new Date().toISOString();
  const stub: PropertyWithDetails = {
    id,
    normalizedAddress: id.replace(/-/g, " "),
    rawAddress: id,
    latitude: null,
    longitude: null,
    createdAt: now,
    updatedAt: now,
    facts: [],
    reviews: [],
    photos: [],
    dimensions: [],
  };
  return stub;
}

export const propertyService: PropertyService = {
  getById,
  resolveAddressToId,
};
