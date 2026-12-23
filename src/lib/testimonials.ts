/**
 * Testimonials stay OFF until there are real, consented reviews.
 * To turn on: add genuine entries to `reviews` and set `showTestimonials` to true.
 * Never add invented names, quotes, counts or ratings.
 */
export type Review = { quote: string; name: string; detail?: string };

export const showTestimonials = false;
export const reviews: Review[] = [];
