/**
 * Normalize an address into a URL-safe slug (id) for routing.
 * Used until we have real geocoding; then id can be a UUID from DB.
 */

export function addressToSlug(address: string): string {
  return address
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "unknown";
}
