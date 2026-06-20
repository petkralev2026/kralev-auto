"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  size = 16,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`Оценка: ${rating} от 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= rating ? "fill-gold text-gold" : "fill-transparent text-charcoal-700"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export function RatingPicker({
  value,
  onChange,
  name = "rating",
}: {
  value: number;
  onChange: (v: number) => void;
  name?: string;
}) {
  return (
    <div role="radiogroup" aria-label="Изберете оценка" className="flex items-center gap-1">
      <input type="hidden" name={name} value={value} />
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={value === i}
          aria-label={`${i} от 5 звезди`}
          onClick={() => onChange(i)}
          className="rounded p-1 transition-transform hover:scale-110"
        >
          <Star
            size={28}
            className={i <= value ? "fill-gold text-gold" : "fill-transparent text-charcoal-700"}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
}
