import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

function TikTokIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82a4.28 4.28 0 0 1-2.93-1.18 4.32 4.32 0 0 1-1.31-2.96h-3.1v13.62a2.6 2.6 0 1 1-2.05-2.54V9.6a5.7 5.7 0 1 0 5.15 5.67V9.4a7.34 7.34 0 0 0 4.24 1.35V7.65a4.3 4.3 0 0 1-.0-1.83Z" />
    </svg>
  );
}

const channels = [
  {
    name: "Instagram",
    handle: siteConfig.social.instagram.handle,
    href: siteConfig.social.instagram.href,
    description: "Снимки от витрината, нови пристигания и истории зад кулисите.",
    Icon: Instagram,
  },
  {
    name: "TikTok",
    handle: siteConfig.social.tiktok.handle,
    href: siteConfig.social.tiktok.href,
    description: "Кратки видеа с детайли, звук на двигателя и бързи обиколки.",
    Icon: TikTokIcon,
  },
  {
    name: "Facebook",
    handle: siteConfig.social.facebook.handle,
    href: siteConfig.social.facebook.href,
    description: "Пълни обяви, отзиви от клиенти и директна връзка с нас.",
    Icon: Facebook,
  },
];

export function SocialHub() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Следвайте пътя"
          title={"Повече от Кралев\u00A0Ауто, навсякъде където сте"}
          description="Голяма част от нашата витрина живее извън сайта — на видео. Последвайте каналите ни за всичко ново, преди да стигне тук."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-md border border-charcoal-800 bg-charcoal-900 p-7 transition-colors hover:border-gold/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <c.Icon size={28} className="text-gold" />
                    <ArrowUpRight
                      size={18}
                      className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-xl text-ivory">{c.name}</h3>
                  <p className="mt-1 text-sm text-gold">{c.handle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{c.description}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
