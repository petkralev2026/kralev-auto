"use client";

import { useState } from "react";
import { Inbox } from "lucide-react";
import { Review, ReviewStatus } from "@/lib/types";
import { ReviewRow } from "@/components/admin/ReviewRow";
import { Badge } from "@/components/ui/Badge";

export function ReviewModerationPanel({
  pending,
  approved,
  rejected,
}: {
  pending: Review[];
  approved: Review[];
  rejected: Review[];
}) {
  const [tab, setTab] = useState<ReviewStatus>("pending");

  const tabs: { key: ReviewStatus; label: string; data: Review[] }[] = [
    { key: "pending", label: "Чакащи", data: pending },
    { key: "approved", label: "Одобрени", data: approved },
    { key: "rejected", label: "Отхвърлени", data: rejected },
  ];

  const active = tabs.find((t) => t.key === tab)!;

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-charcoal-800 pb-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.key
                ? "border-gold/40 bg-gold/10 text-gold"
                : "border-charcoal-700 text-muted hover:text-ivory"
            }`}
          >
            {t.label}
            <Badge tone={tab === t.key ? "gold" : "neutral"} className="px-1.5 py-0.5">
              {t.data.length}
            </Badge>
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {active.data.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-charcoal-700 py-16 text-center">
            <Inbox size={28} className="text-gold" />
            <p className="mt-3 text-sm text-muted">Няма отзиви в тази категория.</p>
          </div>
        ) : (
          active.data.map((review) => <ReviewRow key={review.id} review={review} />)
        )}
      </div>
    </div>
  );
}
