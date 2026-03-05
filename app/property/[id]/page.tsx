import Link from "next/link";
import { notFound } from "next/navigation";
import { propertyService } from "@/lib/data";
import { FACT_LABELS, REVIEW_TAG_LABELS } from "@/lib/constants";
import type { PropertyFactKey, ReviewTag } from "@/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const property = await propertyService.getById(id);

  if (!property) {
    notFound();
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 bg-gray-50 px-4 py-4">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            ← Search another address
          </Link>
          <h1 className="mt-2 text-xl font-semibold text-gray-900">
            {property.normalizedAddress}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Lagos, Nigeria · Last updated {formatDate(property.updatedAt)}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-8">
        {/* Quick facts */}
        {property.facts.length > 0 && (
          <section className="mb-10" aria-labelledby="facts-heading">
            <h2 id="facts-heading" className="mb-4 text-lg font-semibold text-gray-900">
              Quick facts
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {property.facts.map((fact) => (
                <li
                  key={fact.id}
                  className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3"
                >
                  <span className="text-sm font-medium text-gray-700">
                    {FACT_LABELS[fact.key as PropertyFactKey]}
                  </span>
                  <span className="text-sm capitalize text-gray-900">
                    {fact.value.replace(/_/g, " ")}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Dimensions */}
        {property.dimensions.length > 0 && (
          <section className="mb-10" aria-labelledby="dimensions-heading">
            <h2 id="dimensions-heading" className="mb-4 text-lg font-semibold text-gray-900">
              Space
            </h2>
            <ul className="space-y-2">
              {property.dimensions.map((d) => (
                <li
                  key={d.id}
                  className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
                >
                  <span className="text-sm font-medium capitalize text-gray-700">
                    {d.roomName.replace(/_/g, " ")}
                  </span>
                  <span className="text-sm text-gray-900">
                    {d.valueSqm != null ? `${d.valueSqm} m²` : d.valueText ?? "—"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Photos placeholder */}
        <section className="mb-10" aria-labelledby="photos-heading">
          <h2 id="photos-heading" className="mb-4 text-lg font-semibold text-gray-900">
            Photos
          </h2>
          {property.photos.length === 0 ? (
            <p className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
              No photos yet. Be the first to add one.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {property.photos.map((photo) => (
                <li key={photo.id}>
                  <img
                    src={photo.url}
                    alt={photo.caption ?? photo.kind}
                    className="aspect-square rounded-lg object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* What people said */}
        <section className="mb-10" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="mb-4 text-lg font-semibold text-gray-900">
            What people said
          </h2>
          {property.reviews.length === 0 ? (
            <p className="rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
              No reviews yet. Visit the property? Share what you found.
            </p>
          ) : (
            <ul className="space-y-4">
              {property.reviews.map((review) => (
                <li
                  key={review.id}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                >
                  {review.tags.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-1">
                      {review.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700"
                        >
                          {REVIEW_TAG_LABELS[tag as ReviewTag]}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-gray-900">{review.text}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    {review.visitDate
                      ? `Visited ${formatDate(review.visitDate)}`
                      : ""}
                    {" · "}
                    {formatDate(review.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
