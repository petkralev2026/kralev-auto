"use server";

import { revalidatePath } from "next/cache";
import {
  createVehicle,
  updateVehicle,
  updateVehicleStatus,
  deleteVehicle,
  VehicleInput,
} from "@/lib/vehicles-store";
import { FuelType, Transmission, VehicleStatus } from "@/lib/types";

export interface VehicleFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

const FUEL_TYPES: FuelType[] = ["Бензин", "Дизел", "Хибрид", "Електрически", "Газ/Бензин"];
const TRANSMISSIONS: Transmission[] = ["Автоматична", "Ръчна"];
const STATUSES: VehicleStatus[] = ["available", "reserved", "sold"];

function linesToArray(value: string): string[] {
  return value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function parseVehicleForm(formData: FormData): { input: VehicleInput } | { error: string } {
  const refNumber = String(formData.get("refNumber") ?? "").trim();
  const make = String(formData.get("make") ?? "").trim();
  const model = String(formData.get("model") ?? "").trim();
  const year = Number(formData.get("year"));
  const priceBGN = Number(formData.get("priceBGN"));
  const mileageKm = Number(formData.get("mileageKm"));
  const engine = String(formData.get("engine") ?? "").trim();
  const horsepower = Number(formData.get("horsepower"));
  const fuelType = String(formData.get("fuelType") ?? "") as FuelType;
  const transmission = String(formData.get("transmission") ?? "") as Transmission;
  const bodyType = String(formData.get("bodyType") ?? "").trim();
  const color = String(formData.get("color") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const highlights = linesToArray(String(formData.get("highlights") ?? ""));
  const images = linesToArray(String(formData.get("images") ?? ""));
  const status = String(formData.get("status") ?? "available") as VehicleStatus;
  const isFeatured = formData.get("isFeatured") === "on";

  if (!refNumber) return { error: "Референтният номер е задължителен." };
  if (!make || !model) return { error: "Марката и моделът са задължителни." };
  if (!Number.isInteger(year) || year < 1970 || year > new Date().getFullYear() + 1) {
    return { error: "Невалидна година." };
  }
  if (!Number.isFinite(priceBGN) || priceBGN <= 0) return { error: "Невалидна цена." };
  if (!Number.isFinite(mileageKm) || mileageKm < 0) return { error: "Невалиден пробег." };
  if (!engine) return { error: "Двигателят е задължителен." };
  if (!Number.isFinite(horsepower) || horsepower <= 0) return { error: "Невалидна конска мощност." };
  if (!FUEL_TYPES.includes(fuelType)) return { error: "Невалиден тип гориво." };
  if (!TRANSMISSIONS.includes(transmission)) return { error: "Невалидна скоростна кутия." };
  if (!bodyType) return { error: "Типът купе е задължителен." };
  if (!color) return { error: "Цветът е задължителен." };
  if (description.length < 10) return { error: "Описанието трябва да е поне 10 символа." };
  if (images.length === 0) return { error: "Добавете поне един линк към снимка." };
  if (!STATUSES.includes(status)) return { error: "Невалиден статус." };

  return {
    input: {
      refNumber,
      make,
      model,
      year,
      priceBGN,
      mileageKm,
      engine,
      horsepower,
      fuelType,
      transmission,
      bodyType,
      color,
      description,
      highlights,
      images,
      status,
      isFeatured,
    },
  };
}

function revalidateVehiclePaths(id?: string) {
  revalidatePath("/");
  revalidatePath("/inventory");
  revalidatePath("/admin/vehicles");
  if (id) revalidatePath(`/inventory/${id}`);
}

export async function createVehicleAction(
  _prevState: VehicleFormState,
  formData: FormData
): Promise<VehicleFormState> {
  const parsed = parseVehicleForm(formData);
  if ("error" in parsed) return { status: "error", message: parsed.error };

  const result = await createVehicle(parsed.input);
  if (!result.ok) return { status: "error", message: `Грешка: ${result.error}` };

  revalidateVehiclePaths(result.id);
  return { status: "success", message: "Автомобилът беше добавен успешно." };
}

export async function updateVehicleAction(
  id: string,
  _prevState: VehicleFormState,
  formData: FormData
): Promise<VehicleFormState> {
  const parsed = parseVehicleForm(formData);
  if ("error" in parsed) return { status: "error", message: parsed.error };

  const result = await updateVehicle(id, parsed.input);
  if (!result.ok) return { status: "error", message: `Грешка: ${result.error}` };

  revalidateVehiclePaths(id);
  return { status: "success", message: "Промените бяха запазени." };
}

export async function deleteVehicleAction(id: string) {
  const result = await deleteVehicle(id);
  if (result.ok) revalidateVehiclePaths(id);
  return result;
}

export async function updateVehicleStatusAction(id: string, status: VehicleStatus) {
  const result = await updateVehicleStatus(id, status);
  if (result.ok) revalidateVehiclePaths(id);
  return result;
}
