import Link from "next/link";
import { LogOut } from "lucide-react";
import { adminLogout } from "@/app/actions/admin";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/admin/reviews", label: "Отзиви" },
  { href: "/admin/vehicles", label: "Автомобили" },
  { href: "/admin/videos", label: "Видеа" },
];

export function AdminShell({
  active,
  title,
  description,
  children,
  headerAction,
}: {
  active: "reviews" | "vehicles" | "videos";
  title: string;
  description?: string;
  children: React.ReactNode;
  headerAction?: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-charcoal-950">
      <header className="border-b border-charcoal-800">
        <div className="container-page flex h-20 items-center justify-between">
          <div>
            <p className="font-display text-lg text-ivory">
              KRALEV<span className="text-gold">.</span>AUTO
            </p>
            <p className="text-xs text-muted">Администраторски панел</p>
          </div>
          <form action={adminLogout}>
            <button className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-gold">
              <LogOut size={15} /> Изход
            </button>
          </form>
        </div>
        <div className="container-page flex gap-2 pb-4">
          {tabs.map((tab) => {
            const key = tab.href.split("/").pop();
            const isActive = key === active;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "border-gold/40 bg-gold/10 text-gold"
                    : "border-charcoal-700 text-muted hover:text-ivory"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </header>

      <div className="container-page py-12">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl text-ivory md:text-3xl">{title}</h1>
            {description && <p className="mt-2 max-w-xl text-sm text-muted">{description}</p>}
          </div>
          {headerAction}
        </div>

        <div className="mt-10">{children}</div>
      </div>
    </main>
  );
}
