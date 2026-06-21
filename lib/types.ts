/**
 * types.ts — shared domain types for vehicles and reviews.
 */

export type FuelType = "Бензин" | "Дизел" | "Хибрид" | "Електрически" | "Газ/Бензин";
export type Transmission = "Автоматична" | "Ръчна";
export type VehicleStatus = "available" | "reserved" | "sold";

export interface Vehicle {
  id: string;
  /** Internal stock / reference number, shown on the card (e.g. "REF. 0143"). */
  refNumber: string;
  make: string;
  model: string;
  year: number;
  priceBGN: number;
  mileageKm: number;
  engine: string; // e.g. "3.0 TDI V6"
  horsepower: number;
  fuelType: FuelType;
  transmission: Transmission;
  bodyType: string; // e.g. "Седан", "SUV", "Купе"
  color: string;
  description: string;
  highlights: string[];
  images: string[];
  status: VehicleStatus;
  isFeatured: boolean;
  createdAt: string; // ISO date
}

export type ReviewStatus = "pending" | "approved" | "rejected";

export interface Review {
  id: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  status: ReviewStatus;
  createdAt: string; // ISO date
}

export interface VehicleFilters {
  make: string | "all";
  bodyType: string | "all";
  fuelType: string | "all";
  transmission: string | "all";
  priceMin: number | null;
  priceMax: number | null;
  yearMin: number | null;
  yearMax: number | null;
  sort: "newest" | "price-asc" | "price-desc" | "mileage-asc" | "year-desc";
}

export type VideoPlatform = "instagram" | "tiktok";

export interface VideoEmbed {
  id: string;
  platform: VideoPlatform;
  url: string;
  caption: string;
  createdAt: string; // ISO date
}
