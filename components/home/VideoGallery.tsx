import { getVideos } from "@/lib/videos-store";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { VideoEmbedCard } from "@/components/home/VideoEmbedCard";

export async function VideoGallery() {
  const videos = await getVideos();

  if (videos.length === 0) return null;

  return (
    <section id="videa" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Видео"
          title="Последно от Instagram и TikTok"
          description="Кратки клипове направо от витрината — звук на двигателя, детайли по автомобилите и моменти от предаването на ключове."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <Reveal key={video.id} delay={i * 80}>
              <VideoEmbedCard video={video} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
