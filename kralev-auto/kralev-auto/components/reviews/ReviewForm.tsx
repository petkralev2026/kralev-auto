"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { submitReviewAction, SubmitReviewState } from "@/app/actions/reviews";
import { RatingPicker } from "@/components/ui/RatingStars";
import { Button } from "@/components/ui/Button";

const initialState: SubmitReviewState = { status: "idle" };

export function ReviewForm() {
  const [state, formAction] = useFormState(submitReviewAction, initialState);
  const [rating, setRating] = useState(5);

  return (
    <div className="rounded-md border border-charcoal-800 bg-charcoal-900 p-6 md:p-8">
      <h3 className="font-display text-xl text-ivory">Споделете опита си</h3>
      <p className="mt-2 text-sm text-muted">
        Всеки отзив се преглежда от екипа ни преди да се публикува на сайта.
      </p>

      {state.status === "success" ? (
        <div className="mt-6 flex items-start gap-3 rounded border border-gold/30 bg-gold/5 p-4 text-sm text-ivory-dim">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
          <p>{state.message}</p>
        </div>
      ) : (
        <form action={formAction} className="mt-6 space-y-5">
          {/* Honeypot — hidden from real visitors via CSS, left blank by humans. */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            className="absolute -left-[9999px]"
            aria-hidden="true"
          />

          <div>
            <label htmlFor="authorName" className="mb-2 block text-xs uppercase tracking-widest2 text-muted">
              Име
            </label>
            <input
              id="authorName"
              name="authorName"
              type="text"
              required
              minLength={2}
              maxLength={80}
              placeholder="Вашето име"
              className="w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-sm text-ivory placeholder:text-muted focus:border-gold"
            />
          </div>

          <div>
            <p className="mb-2 block text-xs uppercase tracking-widest2 text-muted">Оценка</p>
            <RatingPicker value={rating} onChange={setRating} />
          </div>

          <div>
            <label htmlFor="comment" className="mb-2 block text-xs uppercase tracking-widest2 text-muted">
              Отзив
            </label>
            <textarea
              id="comment"
              name="comment"
              required
              minLength={10}
              maxLength={1000}
              rows={4}
              placeholder="Разкажете накратко за опита си с Кралев Ауто..."
              className="w-full resize-none rounded border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-sm text-ivory placeholder:text-muted focus:border-gold"
            />
          </div>

          {state.status === "error" && (
            <div className="flex items-start gap-2 text-sm text-red-400">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <p>{state.message}</p>
            </div>
          )}

          <SubmitButton />
        </form>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Изпращане..." : "Изпрати отзив"}
    </Button>
  );
}
