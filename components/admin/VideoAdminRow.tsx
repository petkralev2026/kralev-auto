"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { VideoEmbed } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { deleteVideoAction } from "@/app/actions/videos";

export function VideoAdminRow({ video }: { video: VideoEmbed }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Премахни това видео от сайта?")) return;
    startTransition(() => {
      deleteVideoAction(video.id);
    });
  }

  return (
    <div className="flex flex-col gap-3 rounded-md border border-charcoal-800 bg-charcoal-900 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Badge tone="gold">{video.platform === "instagram" ? "Instagram" : "TikTok"}</Badge>
          <span className="text-xs text-muted">{formatDate(video.createdAt)}</span>
        </div>
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block truncate text-sm text-ivory-dim hover:text-gold"
        >
          {video.url}
        </a>
        {video.caption && <p className="mt-1 text-xs text-muted">{video.caption}</p>}
      </div>

      <button
        onClick={handleDelete}
        disabled={isPending}
        className="flex shrink-0 items-center gap-1.5 self-start rounded border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-40 sm:self-center"
      >
        <Trash2 size={13} /> Премахни
      </button>
    </div>
  );
}
