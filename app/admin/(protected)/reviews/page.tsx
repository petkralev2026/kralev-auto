import { getReviewsByStatus } from "@/lib/reviews-store";
import { ReviewModerationPanel } from "@/components/admin/ReviewModerationPanel";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata = { title: "Модерация на отзиви" };
export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const [pending, approved, rejected] = await Promise.all([
    getReviewsByStatus("pending"),
    getReviewsByStatus("approved"),
    getReviewsByStatus("rejected"),
  ]);

  return (
    <AdminShell
      active="reviews"
      title="Отзиви, чакащи преглед"
      description="Нито един отзив не се появява публично на сайта, преди да го одобрите тук."
    >
      <ReviewModerationPanel pending={pending} approved={approved} rejected={rejected} />
    </AdminShell>
  );
}
