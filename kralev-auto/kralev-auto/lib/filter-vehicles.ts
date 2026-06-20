import { Vehicle, VehicleFilters } from "./types";

export const defaultFilters: VehicleFilters = {
  make: "all",
  bodyType: "all",
  fuelType: "all",
  transmission: "all",
  priceMin: null,
  priceMax: null,
  yearMin: null,
  yearMax: null,
  sort: "newest",
};

export function getFilterOptions(vehicles: Vehicle[]) {
  const unique = (values: string[]) => Array.from(new Set(values)).sort();
  return {
    makes: unique(vehicles.map((v) => v.make)),
    bodyTypes: unique(vehicles.map((v) => v.bodyType)),
    fuelTypes: unique(vehicles.map((v) => v.fuelType)),
    priceBounds: [
      Math.min(...vehicles.map((v) => v.priceBGN)),
      Math.max(...vehicles.map((v) => v.priceBGN)),
    ] as const,
    yearBounds: [
      Math.min(...vehicles.map((v) => v.year)),
      Math.max(...vehicles.map((v) => v.year)),
    ] as const,
  };
}

export function filterVehicles(vehicles: Vehicle[], filters: VehicleFilters): Vehicle[] {
  let result = vehicles.filter((v) => {
    if (filters.make !== "all" && v.make !== filters.make) return false;
    if (filters.bodyType !== "all" && v.bodyType !== filters.bodyType) return false;
    if (filters.fuelType !== "all" && v.fuelType !== filters.fuelType) return false;
    if (filters.transmission !== "all" && v.transmission !== filters.transmission) return false;
    if (filters.priceMin != null && v.priceBGN < filters.priceMin) return false;
    if (filters.priceMax != null && v.priceBGN > filters.priceMax) return false;
    if (filters.yearMin != null && v.year < filters.yearMin) return false;
    if (filters.yearMax != null && v.year > filters.yearMax) return false;
    return true;
  });

  switch (filters.sort) {
    case "price-asc":
      result = result.sort((a, b) => a.priceBGN - b.priceBGN);
      break;
    case "price-desc":
      result = result.sort((a, b) => b.priceBGN - a.priceBGN);
      break;
    case "mileage-asc":
      result = result.sort((a, b) => a.mileageKm - b.mileageKm);
      break;
    case "year-desc":
      result = result.sort((a, b) => b.year - a.year);
      break;
    case "newest":
    default:
      result = result.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }

  // Sold vehicles always sink to the bottom regardless of sort.
  return [...result].sort((a, b) => Number(a.status === "sold") - Number(b.status === "sold"));
}
