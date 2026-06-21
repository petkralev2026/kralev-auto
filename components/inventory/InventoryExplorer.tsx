"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import { Vehicle } from "@/lib/types";
import { defaultFilters, filterVehicles } from "@/lib/filter-vehicles";
import { FilterPanel } from "@/components/inventory/FilterPanel";
import { VehicleCard } from "@/components/inventory/VehicleCard";
import { Button } from "@/components/ui/Button";

export function InventoryExplorer({ vehicles }: { vehicles: Vehicle[] }) {
  const [filters, setFilters] = useState(defaultFilters);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => filterVehicles(vehicles, filters), [vehicles, filters]);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <button
        onClick={() => setMobileOpen(true)}
        className="flex items-center justify-center gap-2 rounded border border-charcoal-700 py-3 text-sm font-medium text-ivory lg:hidden"
      >
        <SlidersHorizontal size={16} className="text-gold" />
        Филтри · {filtered.length} резултата
      </button>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <FilterPanel vehicles={vehicles} filters={filters} onChange={setFilters} resultCount={filtered.length} />
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-charcoal-950/80" onClick={() => setMobileOpen(false)} />
          <div className="relative ml-auto h-full w-[88%] max-w-sm overflow-y-auto bg-charcoal-950 p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-display text-base text-ivory">Филтри</p>
              <button onClick={() => setMobileOpen(false)} aria-label="Затвори филтрите" className="text-ivory">
                <X size={22} />
              </button>
            </div>
            <FilterPanel vehicles={vehicles} filters={filters} onChange={setFilters} resultCount={filtered.length} />
            <Button onClick={() => setMobileOpen(false)} className="mt-5 w-full">
              Покажи {filtered.length} автомобила
            </Button>
          </div>
        </div>
      )}

      <div>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-charcoal-700 py-24 text-center">
            <SearchX size={32} className="text-gold" />
            <p className="mt-4 font-display text-lg text-ivory">Няма намерени автомобили</p>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Опитайте с по-широки критерии или изчистете филтрите, за да видите цялата наличност.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
