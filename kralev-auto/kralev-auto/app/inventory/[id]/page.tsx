import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Gauge, Fuel, Cog, Palette, Car, Phone } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { vehicles } from "@/lib/mock-data";
import { siteConfig } from "@/lib/site-config";
import { formatPrice, formatMileage, tabularNums } from "@/lib/utils";

export function generateStaticParams() {
  return vehicles.map((v) => ({ id: v.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const vehicle = vehicles.find((v) => v.id === params.id);
  if (!vehicle) return {};
  return {
    title: `${vehicle.make} ${vehicle.model} (${vehicle.year})`,
    description: vehicle.description,
  };
}

const statusTone = { available: "gold", reserved: "neutral", sold: "danger" } as const;
const statusLabel = { available: "Налична", reserved: "Резервирана", sold: "Продадена" } as const;

const specRows = (v: (typeof vehicles)[number]) => [
  { icon: Calendar, label: "Година", value: `${v.year} г.` },
  { icon: Gauge, label: "Пробег", value: formatMileage(v.mileageKm) },
  { icon: Cog, label: "Двигател", value: `${v.engine} · ${v.horsepower} к.с.` },
  { icon: Fuel, label: "Гориво", value: v.fuelType },
  { icon: Car, label: "Скоростна кутия", value: v.transmission },
  { icon: Palette, label: "Цвят", value: v.color },
];

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = vehicles.find((v) => v.id === params.id);
  if (!vehicle) notFound();

  return (
    <>
      <Navbar />
      <main className="pb-24 pt-32 md:pt-40">
        <div className="container-page">
          <Link href="/inventory" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold">
            <ArrowLeft size={15} /> Обратно към наличността
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-charcoal-800 bg-charcoal-900">
                <Image
                  src={vehicle.images[0]}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={`object-cover ${vehicle.status === "sold" ? "grayscale" : ""}`}
                />
                <div className="absolute left-4 top-4">
                  <Badge tone={statusTone[vehicle.status]}>{statusLabel[vehicle.status]}</Badge>
                </div>
              </div>

              {vehicle.images.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {vehicle.images.slice(1).map((src, i) => (
                    <div key={src} className="relative aspect-[4/3] overflow-hidden rounded border border-charcoal-800">
                      <Image src={src} alt={`${vehicle.make} ${vehicle.model} — снимка ${i + 2}`} fill sizes="20vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-10">
                <h2 className="font-display text-xl text-ivory">Описание</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-dim">{vehicle.description}</p>
              </div>

              <div className="mt-10">
                <h2 className="font-display text-xl text-ivory">Технически детайли</h2>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {specRows(vehicle).map((row) => (
                    <div key={row.label} className="rounded border border-charcoal-800 bg-charcoal-900 p-4">
                      <row.icon size={16} className="text-gold" />
                      <p className="mt-3 text-[11px] uppercase tracking-widest2 text-muted">{row.label}</p>
                      <p className={`mt-1 text-sm text-ivory ${tabularNums}`}>{row.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {vehicle.highlights.length > 0 && (
                <div className="mt-10">
                  <h2 className="font-display text-xl text-ivory">Акценти</h2>
                  <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {vehicle.highlights.map((h) => (
                      <li key={h} className="rounded border border-charcoal-800 px-3 py-2 text-xs text-ivory-dim">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="lg:sticky lg:top-28 lg:h-fit">
              <div className="rounded-md border border-charcoal-800 bg-charcoal-900 p-6">
                <p className={`text-xs uppercase tracking-widest2 text-muted ${tabularNums}`}>{vehicle.refNumber}</p>
                <p className="mt-2 text-xs uppercase tracking-widest2 text-gold">{vehicle.make}</p>
                <h1 className="mt-1 font-display text-2xl text-ivory">{vehicle.model}</h1>
                <p className={`mt-4 font-display text-3xl text-gold ${tabularNums}`}>{formatPrice(vehicle.priceBGN)}</p>

                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink href={siteConfig.contact.phoneHref} size="lg">
                    <Phone size={16} /> Обади се сега
                  </ButtonLink>
                  <ButtonLink href={siteConfig.contact.whatsappHref} variant="secondary" size="lg">
                    Запитване през WhatsApp
                  </ButtonLink>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted">
                  Споменете {vehicle.refNumber}, когато се свържете с нас, за да получите незабавна информация.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
