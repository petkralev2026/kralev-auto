"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/lib/mock-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="galeriya" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Галерия"
          title="Избрани пристигания и завършени сделки"
          description="Кадри от нашето студио и от моментите на предаване на ключовете — атмосферата на Кралев Ауто, видяна отблизо."
        />

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] md:grid-cols-4 md:gap-5">
          {galleryImages.map((img, i) => (
            <Reveal
              key={img.src + i}
              delay={i * 60}
              className={i === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
            >
              <button
                onClick={() => setActiveIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-md border border-charcoal-800"
                aria-label="Отвори снимка в цял размер"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-charcoal-950/0 transition-colors group-hover:bg-charcoal-950/20" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  );
}

function Lightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const image = galleryImages[index];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-950/95 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Затвори"
        className="absolute right-5 top-5 text-ivory-dim transition-colors hover:text-gold"
      >
        <X size={28} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index - 1 + galleryImages.length) % galleryImages.length);
        }}
        aria-label="Предишна снимка"
        className="absolute left-3 text-ivory-dim transition-colors hover:text-gold md:left-8"
      >
        <ChevronLeft size={32} />
      </button>

      <div className="relative h-[70vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <Image src={image.src} alt={image.alt} fill sizes="90vw" className="object-contain" />
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((index + 1) % galleryImages.length);
        }}
        aria-label="Следваща снимка"
        className="absolute right-3 text-ivory-dim transition-colors hover:text-gold md:right-8"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}
