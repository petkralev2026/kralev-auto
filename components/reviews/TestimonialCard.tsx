import { Review } from "@/lib/types";
import { RatingStars } from "@/components/ui/RatingStars";
import { formatDate } from "@/lib/utils";

export function TestimonialCard({ review }: { review: Review }) {
  return (
    <div className="flex h-full flex-col rounded-md border border-charcoal-800 bg-charcoal-900 p-6">
      <RatingStars rating={review.rating} />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ivory-dim">&bdquo;{review.comment}&ldquo;</p>
      <div className="mt-6 flex items-center justify-between border-t border-charcoal-800 pt-4">
        <p className="text-sm font-semibold text-ivory">{review.authorName}</p>
        <p className="text-xs text-muted">{formatDate(review.createdAt)}</p>
      </div>
    </div>
  );
}
