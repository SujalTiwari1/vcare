import { reviews, showTestimonials } from "@/lib/testimonials";

export function Testimonials() {
  if (!showTestimonials || reviews.length === 0) return null;
  return (
    <section className="border-t border-line" aria-labelledby="reviews-h">
      <div className="wrap py-16 lg:py-24">
        <h2 id="reviews-h" className="text-h2 text-ink">What families say</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="rounded-card border border-line p-6">
              <blockquote className="text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
              <p className="mt-4 font-semibold text-ink">{r.name}</p>
              {r.detail && <p className="text-sm text-ink-soft">{r.detail}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
