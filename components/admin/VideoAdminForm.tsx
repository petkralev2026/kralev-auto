"use client";

import { useFormState, useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Plus } from "lucide-react";
import { createVideoAction, VideoFormState } from "@/app/actions/videos";
import { Button } from "@/components/ui/Button";

const initialState: VideoFormState = { status: "idle" };

export function VideoAdminForm() {
  const [state, formAction] = useFormState(createVideoAction, initialState);

  return (
    <div className="rounded-md border border-charcoal-800 bg-charcoal-900 p-6">
      <h2 className="font-display text-base text-ivory">Добави видео</h2>
      <p className="mt-1 text-sm text-muted">
        Постни линк към публичен пост в Instagram или TikTok — платформата се разпознава автоматично.
      </p>

      <form action={formAction} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <input
            type="url"
            name="url"
            required
            placeholder="https://www.instagram.com/reel/... или https://www.tiktok.com/@.../video/..."
            className="w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-2.5 text-sm text-ivory placeholder:text-muted focus:border-gold"
          />
        </div>
        <div className="flex-1">
          <input
            type="text"
            name="caption"
            placeholder="Кратко описание (по желание)"
            className="w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-2.5 text-sm text-ivory placeholder:text-muted focus:border-gold"
          />
        </div>
        <SubmitButton />
      </form>

      {state.status === "success" && (
        <div className="mt-4 flex items-start gap-2 text-sm text-gold">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> <p>{state.message}</p>
        </div>
      )}
      {state.status === "error" && (
        <div className="mt-4 flex items-start gap-2 text-sm text-red-400">
          <AlertCircle size={16} className="mt-0.5 shrink-0" /> <p>{state.message}</p>
        </div>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="shrink-0">
      <Plus size={15} /> {pending ? "Добавяне..." : "Добави"}
    </Button>
  );
}
