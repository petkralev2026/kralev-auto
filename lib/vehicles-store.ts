import "server-only";
import { Vehicle, VehicleStatus } from "./types";
import { vehicles as seedVehicles } from "./mock-data";
import { getSupabaseServerClient, hasSupabaseConfig } from "./supabase/server";
import { getSupabaseAdminClient } from "./supabase/admin";

/**
 * vehicles-store.ts
 * ------------------------------------------------------------------------
 * Server-only data access layer for inventory. Same dual-mode pattern as
 * reviews-store.ts:
 *
 * - No Supabase env vars set → an in-memory store seeded from
 *   lib/mock-data.ts, so /admin/vehicles is fully usable for local
 *   dev/demos with zero setup. Resets on server restart.
 * - Supabase configured → reads go through the anon client (public, RLS
 *   allows anyone to read vehicles); writes go through the admin
 *   (service-role) client, since mutations only ever happen from inside
 *   the cookie-gated /admin panel — see lib/supabase/admin.ts.
 * ------------------------------------------------------------------------
 */

let memoryVehicles: Vehicle[] = seedVehicles.map((v) => ({ ...v }));

export async function getVehicles(): Promise<Vehicle[]> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseServerClient()!;
    const { data, error } = await supabase
      .from("vehicles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[vehicles-store] getVehicles error:", error.message);
      return [];
    }
    return (data ?? []).map(mapRow);
  }

  return [...memoryVehicles].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function getVehicleById(id: string): Promise<Vehicle | null> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseServerClient()!;
    const { data, error } = await supabase.from("vehicles").select("*").eq("id", id).maybeSingle();
    if (error || !data) return null;
    return mapRow(data);
  }

  return memoryVehicles.find((v) => v.id === id) ?? null;
}

export interface VehicleInput {
  refNumber: string;
  make: string;
  model: string;
  year: number;
  priceBGN: number;
  mileageKm: number;
  engine: string;
  horsepower: number;
  fuelType: Vehicle["fuelType"];
  transmission: Vehicle["transmission"];
  bodyType: string;
  color: string;
  description: string;
  highlights: string[];
  images: string[];
  status: VehicleStatus;
  isFeatured: boolean;
}

export async function createVehicle(
  input: VehicleInput
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { data, error } = await supabase
      .from("vehicles")
      .insert(toRow(input))
      .select("id")
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, id: data.id };
  }

  const id = `v${Date.now()}`;
  memoryVehicles.unshift({ ...input, id, createdAt: new Date().toISOString() });
  return { ok: true, id };
}

export async function updateVehicle(
  id: string,
  input: VehicleInput
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { error } = await supabase.from("vehicles").update(toRow(input)).eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryVehicles = memoryVehicles.map((v) => (v.id === id ? { ...v, ...input } : v));
  return { ok: true };
}

export async function updateVehicleStatus(
  id: string,
  status: VehicleStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { error } = await supabase.from("vehicles").update({ status }).eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryVehicles = memoryVehicles.map((v) => (v.id === id ? { ...v, status } : v));
  return { ok: true };
}

export async function deleteVehicle(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  if (hasSupabaseConfig()) {
    const supabase = getSupabaseAdminClient();
    if (!supabase) return { ok: false, error: "Missing SUPABASE_SERVICE_ROLE_KEY" };
    const { error } = await supabase.from("vehicles").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  memoryVehicles = memoryVehicles.filter((v) => v.id !== id);
  return { ok: true };
}

interface VehicleRow {
  id: string;
  ref_number: string;
  make: string;
  model: string;
  year: number;
  price_bgn: number;
  mileage_km: number;
  engine: string;
  horsepower: number;
  fuel_type: Vehicle["fuelType"];
  transmission: Vehicle["transmission"];
  body_type: string;
  color: string;
  description: string;
  highlights: string[];
  images: string[];
  status: VehicleStatus;
  is_featured: boolean;
  created_at: string;
}

function mapRow(row: VehicleRow): Vehicle {
  return {
    id: row.id,
    refNumber: row.ref_number,
    make: row.make,
    model: row.model,
    year: row.year,
    priceBGN: row.price_bgn,
    mileageKm: row.mileage_km,
    engine: row.engine,
    horsepower: row.horsepower,
    fuelType: row.fuel_type,
    transmission: row.transmission,
    bodyType: row.body_type,
    color: row.color,
    description: row.description,
    highlights: row.highlights ?? [],
    images: row.images ?? [],
    status: row.status,
    isFeatured: row.is_featured,
    createdAt: row.created_at,
  };
}

function toRow(input: VehicleInput) {
  return {
    ref_number: input.refNumber,
    make: input.make,
    model: input.model,
    year: input.year,
    price_bgn: input.priceBGN,
    mileage_km: input.mileageKm,
    engine: input.engine,
    horsepower: input.horsepower,
    fuel_type: input.fuelType,
    transmission: input.transmission,
    body_type: input.bodyType,
    color: input.color,
    description: input.description,
    highlights: input.highlights,
    images: input.images,
    status: input.status,
    is_featured: input.isFeatured,
  };
}
