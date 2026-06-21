"use client";

import { useTransition } from "react";
import { Check, X, RotateCcw } from "lucide-react";
import { Review, ReviewStatus } from "@/lib/types";
import { RatingStars } from "@/components/ui/RatingStars";
import { formatDate } from "@/lib/utils";
import { moderateReviewAction } from "@/app/actions/reviews";

export function ReviewRow({ review }: { review: Review }) {
  const [isPending, startTransition] = useTransition();

  function moderate(status: ReviewStatus) {
    if (status === "pending") return;
    startTransition(() => {
      moderateReviewAction(review.id, status);
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-md border border-charcoal-800 bg-charcoal-900 p-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-semibold text-ivory">{review.authorName}</p>
          <RatingStars rating={review.rating} size={14} />
          <span className="text-xs text-muted">{formatDate(review.createdAt)}</span>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ivory-dim">{review.comment}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {review.status !== "approved" && (
          <button
            onClick={() => moderate("approved")}
            disabled={isPending}
            className="flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 transition-colors hover:bg-emerald-500/20 disabled:opacity-40"
          >
            <Check size={14} /> {review.status === "rejected" ? "Възстанови" : "Одобри"}
          </button>
        )}
        {review.status !== "rejected" && (
          <button
            onClick={() => moderate("rejected")}
            disabled={isPending}
            className="flex items-center gap-1.5 rounded border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-40"
          >
            {review.status === "approved" ? <RotateCcw size={14} /> : <X size={14} />}
            {review.status === "approved" ? "Премахни" : "Отхвърли"}
          </button>
        )}
      </div>
    </div>
  );
}
