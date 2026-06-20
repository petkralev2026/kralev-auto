import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal-950">
      <Image
        src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=2400&auto=format&fit=crop"
        alt="Премиум автомобил, заснет в студио при кехлибарено осветление"
        fill
        priority
        className="object-cover opacity-70"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-scrim-b" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,164,99,0.12),transparent_60%)]" />

      <div className="container-page relative z-10 w-full pb-20 pt-40 md:pb-28">
        <Reveal>
          <p className="eyebrow mb-6">Дигитален шоурум · {siteConfig.contact.addressLine.split(",")[1]?.trim() ?? "България"}</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
            {siteConfig.brand.tagline}
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-ivory-dim md:text-lg">
            {siteConfig.brand.description}
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="/inventory" size="lg">
              Разгледай наличността
            </ButtonLink>
            <ButtonLink href="/#kontakti" size="lg" variant="secondary">
              Свържи се с нас
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted md:flex">
        <span className="text-[10px] uppercase tracking-widest2">Разгледай</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
