import { Film } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { VideoAdminForm } from "@/components/admin/VideoAdminForm";
import { VideoAdminRow } from "@/components/admin/VideoAdminRow";
import { getVideos } from "@/lib/videos-store";

export const metadata = { title: "Управление на видеа" };
export const dynamic = "force-dynamic";

export default async function AdminVideosPage() {
  const videos = await getVideos();

  return (
    <AdminShell
      active="videos"
      title="Видео галерия"
      description="Тези видеа се показват в секция 'Видео' на началната страница."
    >
      <VideoAdminForm />

      <div className="mt-8">
        {videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-charcoal-700 py-16 text-center">
            <Film size={28} className="text-gold" />
            <p className="mt-3 text-sm text-muted">Все още няма добавени видеа.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {videos.map((video) => (
              <VideoAdminRow key={video.id} video={video} />
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
