// components/Reviews.jsx
import Link from "next/link";

export function Stars({ rating, className = "" }) {
  return (
    <span className={`tracking-[0.12em] ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
      <span className="text-brand">{"★".repeat(rating)}</span>
      <span className="text-white/20">{"★".repeat(5 - rating)}</span>
    </span>
  );
}

function when(iso) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

export function ReviewCard({ review, showProduct = false }) {
  return (
    <div className="border-t border-white/15 pt-5 h-full flex flex-col">
      <Stars rating={review.rating} className="text-lg" />
      <p className="mt-3 text-white/85 leading-relaxed whitespace-pre-line">{review.text}</p>
      <p className="mt-auto pt-4 text-sm text-white/55">
        {review.displayName}
        {showProduct ? `, ${review.productName}` : ""} · {when(review.createdAt)}
      </p>
    </div>
  );
}

// Review section for a product page. With no reviews yet it only shows the invitation.
export default function Reviews({ reviews, slug }) {
  const n = reviews.length;
  const avg = n ? reviews.reduce((s, r) => s + r.rating, 0) / n : 0;
  return (
    <section className="vx-container pb-20">
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div>
          <h2 className="text-2xl md:text-3xl font-heading uppercase tracking-[0.14em]">Reviews</h2>
          {n > 0 ? (
            <p className="mt-3 vx-muted">
              <Stars rating={Math.round(avg)} /> {avg.toFixed(1)} out of 5, from {n}{" "}
              {n === 1 ? "customer" : "customers"}.
            </p>
          ) : (
            <p className="mt-3 vx-muted">No reviews yet. If you own one, yours can be the first.</p>
          )}
        </div>
        <Link href={`/review?product=${slug}`} className="vx-btn">
          Leave a Review
        </Link>
      </div>
      {n > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      )}
    </section>
  );
}
