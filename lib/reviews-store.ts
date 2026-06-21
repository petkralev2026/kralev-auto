import "server-only";
import { Review, ReviewStatus } from "./types";
import { getSupabaseServerClient, hasSupabaseConfig } from "./supabase/server";
import { getSupabaseAdminClient } from "./supabase/admin";

/**
 * reviews-store.ts
 * ------------------------------------------------------------------------
 * Server-only data access layer for testimonials/reviews. This is the ONE
 * place that knows whether reviews live in Supabase or in a local fallback.
 *
 * - If NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are set,
 *   every call goes through Supabase and respects the RLS policies defined
 *   in /supabase/schema.sql (public can insert + read approved rows only;
 *   an authenticated admin can read/update everything).
 *
 * - Otherwise, an in-memory store keeps the moderation flow fully working
 *   for local development / demos without requiring Supabase setup first.
 *   This resets on server restart — wire up Supabase before going live.
 * ------------------------------------------------------------------------
 */

let memoryReviews: Review[] = [
  {
    id: "r1",
    authorName: "Светослав Петров",
    rating: 5,
    comment:
      "Изключително коректно отношение от началото до края на сделката. Колата беше точно както по снимките, документите бяха подготвени перфектно.",
    status: "approved",
    createdAt: "2026-05-02",
  },
  {
    id: "r2",
    authorName: "Мария Георгиева",
    rating: 5,
    comment:
      "Препоръчвам Кралев Ауто на всеки, който търси сигурност при покупка на употребяван автомобил. Получих пълна история и честна оценка на състоянието.",
    status: "approved",
    createdAt: "2026-04-18",
  },
  {
    id: "r3",
    authorName: "Иван Колев",
    rating: 4,
    comment:
      "Добро обслужване, отзивчив екип. Леко забавяне с прехвърлянето, но иначе всичко мина гладко.",
    status: "approved",
    createdAt: "2026-03-22",
  },
  {
    id: "r4",
    authorName: "Десислава Тодорова",
    rating: 5,
    comment:
      "Купих BMW X5 миналия месец — невероятно гладка сделка, всичко обяснено детайлно. Ще се върна и за следващата си кола.",
    status: "pending",
    createdAt: "2026-06-15",
  },
  {
    id: "r5",
    authorName: "Николай Атанасов",
    rating: 5,
    comment: "Много добро отношение и прозрачност по отношение на пробега и историята на автомобила.",
    status: "pending",
    createdAt: "2026-06-17",
  },
];

export async function getApprovedReviews(): Promise<Review[]> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseServerClient()!;
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[reviews-store] getApprovedReviews error:", error.message);
      return [];
    }
    return (data ?? []).map(mapRow);
  }

  return memoryReviews
    .filter((r) => r.status === "approved")
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function getReviewsByStatus(status: ReviewStatus): Promise<Review[]> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseServerClient()!;
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("status", status)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[reviews-store] getReviewsByStatus error:", error.message);
      return [];
    }
    return (data ?? []).map(mapRow);
  }

  return memoryReviews
    .filter((r) => r.status === status)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function createReview(input: {
  authorName: string;
  rating: number;
  comment: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseServerClient()!;
    // Note: `status` is intentionally omitted — the database column default
    // ('pending') and the RLS insert policy are what guarantee a visitor
    // can never publish their own review directly.
    const { error } = await supabase.from("reviews").insert({
      author_name: input.authorName,
      rating: input.rating,
      comment: input.comment,
    });

    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryReviews.unshift({
    id: `r${Date.now()}`,
    authorName: input.authorName,
    rating: input.rating as Review["rating"],
    comment: input.comment,
    status: "pending",
    createdAt: new Date().toISOString(),
  });
  return { ok: true };
}

export async function updateReviewStatus(
  id: string,
  status: ReviewStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    // Uses the service-role client deliberately: this function is only ever
    // called from server actions already behind the /admin cookie gate, and
    // our admin auth isn't a real Supabase session, so an RLS policy scoped
    // `to authenticated` would otherwise silently block this. See
    // lib/supabase/admin.ts for the full rationale.
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { error } = await supabase.from("reviews").update({ status }).eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryReviews = memoryReviews.map((r) => (r.id === id ? { ...r, status } : r));
  return { ok: true };
}

export async function getPendingCount(): Promise<number> {
  const pending = await getReviewsByStatus("pending");
  return pending.length;
}

interface ReviewRow {
  id: string;
  author_name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  status: ReviewStatus;
  created_at: string;
}

function mapRow(row: ReviewRow): Review {
  return {
    id: row.id,
    authorName: row.author_name,
    rating: row.rating,
    comment: row.comment,
    status: row.status,
    createdAt: row.created_at,
  };
}
