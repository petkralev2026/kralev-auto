import { Lock, AlertCircle } from "lucide-react";
import { adminLogin } from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Администрация — вход" };

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-charcoal-950 px-6">
      <div className="w-full max-w-sm rounded-md border border-charcoal-800 bg-charcoal-900 p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
          <Lock size={18} className="text-gold" />
        </div>
        <h1 className="mt-5 font-display text-xl text-ivory">Администрация</h1>
        <p className="mt-2 text-sm text-muted">Въведете кода за достъп, за да управлявате отзивите.</p>

        <form action={adminLogin} className="mt-6 space-y-4">
          <div>
            <label htmlFor="code" className="mb-2 block text-xs uppercase tracking-widest2 text-muted">
              Код за достъп
            </label>
            <input
              id="code"
              name="code"
              type="password"
              required
              autoFocus
              className="w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-sm text-ivory focus:border-gold"
            />
          </div>

          {searchParams.error && (
            <div className="flex items-start gap-2 text-sm text-red-400">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <p>Грешен код за достъп. Опитайте отново.</p>
            </div>
          )}

          <Button type="submit" className="w-full">
            Влез
          </Button>
        </form>
      </div>
    </main>
  );
}
