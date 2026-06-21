"use client";

import { useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { Vehicle, VehicleStatus } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { formatPrice, formatMileage, tabularNums } from "@/lib/utils";
import { deleteVehicleAction, updateVehicleStatusAction } from "@/app/actions/vehicles";

const statusTone = { available: "gold", reserved: "neutral", sold: "danger" } as const;
const statusLabel = { available: "Налична", reserved: "Резервирана", sold: "Продадена" } as const;

export function VehicleAdminRow({ vehicle }: { vehicle: Vehicle }) {
  const [isPending, startTransition] = useTransition();

  function changeStatus(status: VehicleStatus) {
    startTransition(() => {
      updateVehicleStatusAction(vehicle.id, status);
    });
  }

  function handleDelete() {
    if (!confirm(`Изтрий "${vehicle.make} ${vehicle.model}"? Това действие е необратимо.`)) return;
    startTransition(() => {
      deleteVehicleAction(vehicle.id);
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-md border border-charcoal-800 bg-charcoal-900 p-4 sm:flex-row sm:items-center">
      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded border border-charcoal-800 bg-charcoal-800">
        {vehicle.images[0] && (
          <Image src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} fill sizes="112px" className="object-cover" />
        )}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-display text-base text-ivory">{vehicle.make} {vehicle.model}</p>
          <Badge tone={statusTone[vehicle.status]}>{statusLabel[vehicle.status]}</Badge>
          {vehicle.isFeatured && <Badge tone="gold">Избрана</Badge>}
        </div>
        <p className={`mt-1 text-xs text-muted ${tabularNums}`}>
          {vehicle.refNumber} · {vehicle.year} г. · {formatMileage(vehicle.mileageKm)} · {formatPrice(vehicle.priceBGN)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={vehicle.status}
          onChange={(e) => changeStatus(e.target.value as VehicleStatus)}
          disabled={isPending}
          className="rounded border border-charcoal-700 bg-charcoal-950 px-2.5 py-1.5 text-xs text-ivory disabled:opacity-40"
          aria-label="Промени статус"
        >
          <option value="available">Налична</option>
          <option value="reserved">Резервирана</option>
          <option value="sold">Продадена</option>
        </select>

        <Link
          href={`/admin/vehicles/${vehicle.id}/edit`}
          className="flex items-center gap-1.5 rounded border border-charcoal-700 px-3 py-1.5 text-xs font-semibold text-ivory-dim transition-colors hover:border-gold hover:text-gold"
        >
          <Pencil size={13} /> Редактирай
        </Link>

        <button
          onClick={handleDelete}
          disabled={isPending}
          className="flex items-center gap-1.5 rounded border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-40"
        >
          <Trash2 size={13} /> Изтрий
        </button>
      </div>
    </div>
  );
}
