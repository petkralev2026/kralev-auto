import { LogOut } from "lucide-react";
import { getReviewsByStatus } from "@/lib/reviews-store";
import { ReviewModerationPanel } from "@/components/admin/ReviewModerationPanel";
import { adminLogout } from "@/app/actions/admin";

export const metadata = { title: "Модерация на отзиви" };
export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const [pending, approved, rejected] = await Promise.all([
    getReviewsByStatus("pending"),
    getReviewsByStatus("approved"),
    getReviewsByStatus("rejected"),
  ]);

  return (
    <main className="min-h-screen bg-charcoal-950">
      <header className="border-b border-charcoal-800">
        <div className="container-page flex h-20 items-center justify-between">
          <div>
            <p className="font-display text-lg text-ivory">
              KRALEV<span className="text-gold">.</span>AUTO
            </p>
            <p className="text-xs text-muted">Панел за модерация на отзиви</p>
          </div>
          <form action={adminLogout}>
            <button className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-gold">
              <LogOut size={15} /> Изход
            </button>
          </form>
        </div>
      </header>

      <div className="container-page py-12">
        <h1 className="font-display text-2xl text-ivory md:text-3xl">Отзиви, чакащи преглед</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Нито един отзив не се появява публично на сайта, преди да го одобрите тук.
        </p>

        <div className="mt-10">
          <ReviewModerationPanel pending={pending} approved={approved} rejected={rejected} />
        </div>
      </div>
    </main>
  );
}
