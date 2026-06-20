import Image from "next/image";
import Link from "next/link";
import { Gauge, Fuel, Cog, Calendar } from "lucide-react";
import { Vehicle } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatPrice, formatMileage, tabularNums } from "@/lib/utils";

const statusTone = {
  available: "gold",
  reserved: "neutral",
  sold: "danger",
} as const;

const statusLabel = {
  available: "Налична",
  reserved: "Резервирана",
  sold: "Продадена",
} as const;

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const isSold = vehicle.status === "sold";

  return (
    <Link
      href={`/inventory/${vehicle.id}`}
      className="group relative flex flex-col overflow-hidden rounded-md border border-charcoal-800 bg-charcoal-900 transition-colors hover:border-gold/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-800">
        <Image
          src={vehicle.images[0]}
          alt={`${vehicle.make} ${vehicle.model}, ${vehicle.year} г.`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
            isSold ? "grayscale" : ""
          }`}
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-scrim-t" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge tone={statusTone[vehicle.status]}>{statusLabel[vehicle.status]}</Badge>
        </div>
        <span className={`absolute right-3 top-3 font-display text-[11px] tracking-wide text-ivory/80 ${tabularNums}`}>
          {vehicle.refNumber}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest2 text-muted">{vehicle.make}</p>
            <h3 className="mt-1 font-display text-lg leading-snug text-ivory">{vehicle.model}</h3>
          </div>
          <p className={`shrink-0 font-display text-lg text-gold ${tabularNums}`}>
            {formatPrice(vehicle.priceBGN)}
          </p>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{vehicle.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-y-3 border-t border-charcoal-800 pt-4 text-xs text-ivory-dim">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-gold" />
            <span className={tabularNums}>{vehicle.year} г.</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge size={14} className="text-gold" />
            <span className={tabularNums}>{formatMileage(vehicle.mileageKm)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Fuel size={14} className="text-gold" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Cog size={14} className="text-gold" />
            <span>{vehicle.engine}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
