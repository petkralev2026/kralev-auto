"use client";

import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { Vehicle, VehicleFilters } from "@/lib/types";
import { getFilterOptions } from "@/lib/filter-vehicles";
import { formatPrice } from "@/lib/utils";

const selectClass =
  "w-full appearance-none rounded border border-charcoal-700 bg-charcoal-950 px-4 py-2.5 text-sm text-ivory focus:border-gold";

const labelClass = "mb-2 block text-xs uppercase tracking-widest2 text-muted";

const sortOptions: { value: VehicleFilters["sort"]; label: string }[] = [
  { value: "newest", label: "Най-нови" },
  { value: "price-asc", label: "Цена: ниска към висока" },
  { value: "price-desc", label: "Цена: висока към ниска" },
  { value: "mileage-asc", label: "Пробег: нисък към висок" },
  { value: "year-desc", label: "Година: нова към стара" },
];

export function FilterPanel({
  vehicles,
  filters,
  onChange,
  resultCount,
}: {
  vehicles: Vehicle[];
  filters: VehicleFilters;
  onChange: (next: VehicleFilters) => void;
  resultCount: number;
}) {
  const options = getFilterOptions(vehicles);

  function set<K extends keyof VehicleFilters>(key: K, value: VehicleFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  function reset() {
    onChange({
      make: "all",
      bodyType: "all",
      fuelType: "all",
      transmission: "all",
      priceMin: null,
      priceMax: null,
      yearMin: null,
      yearMax: null,
      sort: "newest",
    });
  }

  return (
    <aside className="rounded-md border border-charcoal-800 bg-charcoal-900 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-ivory">
          <SlidersHorizontal size={16} className="text-gold" />
          <h2 className="font-display text-base">Филтри</h2>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-gold"
        >
          <RotateCcw size={13} />
          Изчисти
        </button>
      </div>

      <p className="mt-1 text-xs text-muted">
        <span className="text-gold">{resultCount}</span> намерени автомобила
      </p>

      <div className="mt-6 space-y-6">
        <div>
          <label className={labelClass} htmlFor="f-make">Марка</label>
          <select
            id="f-make"
            className={selectClass}
            value={filters.make}
            onChange={(e) => set("make", e.target.value)}
          >
            <option value="all">Всички марки</option>
            {options.makes.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="f-body">Тип купе</label>
          <select
            id="f-body"
            className={selectClass}
            value={filters.bodyType}
            onChange={(e) => set("bodyType", e.target.value)}
          >
            <option value="all">Всички типове</option>
            {options.bodyTypes.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="f-fuel">Гориво</label>
          <select
            id="f-fuel"
            className={selectClass}
            value={filters.fuelType}
            onChange={(e) => set("fuelType", e.target.value)}
          >
            <option value="all">Всички горива</option>
            {options.fuelTypes.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="f-trans">Скоростна кутия</label>
          <select
            id="f-trans"
            className={selectClass}
            value={filters.transmission}
            onChange={(e) => set("transmission", e.target.value)}
          >
            <option value="all">Всички</option>
            <option value="Автоматична">Автоматична</option>
            <option value="Ръчна">Ръчна</option>
          </select>
        </div>

        <div>
          <p className={labelClass}>
            Цена: {formatPrice(filters.priceMin ?? options.priceBounds[0])} – {formatPrice(filters.priceMax ?? options.priceBounds[1])}
          </p>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={options.priceBounds[0]}
              max={options.priceBounds[1]}
              step={1000}
              value={filters.priceMin ?? options.priceBounds[0]}
              onChange={(e) => set("priceMin", Number(e.target.value))}
              className="w-full accent-[#C9A463]"
              aria-label="Минимална цена"
            />
          </div>
          <div className="mt-2 flex items-center gap-3">
            <input
              type="range"
              min={options.priceBounds[0]}
              max={options.priceBounds[1]}
              step={1000}
              value={filters.priceMax ?? options.priceBounds[1]}
              onChange={(e) => set("priceMax", Number(e.target.value))}
              className="w-full accent-[#C9A463]"
              aria-label="Максимална цена"
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="f-sort">Подреди по</label>
          <select
            id="f-sort"
            className={selectClass}
            value={filters.sort}
            onChange={(e) => set("sort", e.target.value as VehicleFilters["sort"])}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
}
