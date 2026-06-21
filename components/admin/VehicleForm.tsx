"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Vehicle } from "@/lib/types";
import { VehicleFormState } from "@/app/actions/vehicles";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-2.5 text-sm text-ivory placeholder:text-muted focus:border-gold";
const labelClass = "mb-2 block text-xs uppercase tracking-widest2 text-muted";

const initialState: VehicleFormState = { status: "idle" };

export function VehicleForm({
  action,
  vehicle,
  submitLabel,
}: {
  action: (prevState: VehicleFormState, formData: FormData) => Promise<VehicleFormState>;
  vehicle?: Vehicle;
  submitLabel: string;
}) {
  const [state, formAction] = useFormState(action, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.status === "success") {
      const timeout = setTimeout(() => router.push("/admin/vehicles"), 900);
      return () => clearTimeout(timeout);
    }
  }, [state.status, router]);

  return (
    <form action={formAction} className="space-y-8">
      {state.status === "success" && (
        <div className="flex items-start gap-3 rounded border border-gold/30 bg-gold/5 p-4 text-sm text-ivory-dim">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
          <p>{state.message} Пренасочване...</p>
        </div>
      )}
      {state.status === "error" && (
        <div className="flex items-start gap-3 rounded border border-red-500/30 bg-red-500/5 p-4 text-sm text-red-400">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{state.message}</p>
        </div>
      )}

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Референтен номер" name="refNumber" defaultValue={vehicle?.refNumber} placeholder="REF. 0001" required />
        <Field label="Марка" name="make" defaultValue={vehicle?.make} placeholder="BMW" required />
        <Field label="Модел" name="model" defaultValue={vehicle?.model} placeholder="M5 Competition" required />
        <Field label="Година" name="year" type="number" defaultValue={vehicle?.year} placeholder="2022" required />
        <Field label="Цена (лв.)" name="priceBGN" type="number" defaultValue={vehicle?.priceBGN} placeholder="189900" required />
        <Field label="Пробег (км)" name="mileageKm" type="number" defaultValue={vehicle?.mileageKm} placeholder="24500" required />
        <Field label="Двигател" name="engine" defaultValue={vehicle?.engine} placeholder="4.4 V8 Twin-Turbo" required />
        <Field label="Конски сили" name="horsepower" type="number" defaultValue={vehicle?.horsepower} placeholder="625" required />
        <div>
          <label className={labelClass} htmlFor="fuelType">Гориво</label>
          <select id="fuelType" name="fuelType" defaultValue={vehicle?.fuelType ?? "Бензин"} className={inputClass} required>
            <option>Бензин</option>
            <option>Дизел</option>
            <option>Хибрид</option>
            <option>Електрически</option>
            <option>Газ/Бензин</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="transmission">Скоростна кутия</label>
          <select id="transmission" name="transmission" defaultValue={vehicle?.transmission ?? "Автоматична"} className={inputClass} required>
            <option>Автоматична</option>
            <option>Ръчна</option>
          </select>
        </div>
        <Field label="Тип купе" name="bodyType" defaultValue={vehicle?.bodyType} placeholder="Седан" required />
        <Field label="Цвят" name="color" defaultValue={vehicle?.color} placeholder="Marina Bay Blue" required />
        <div>
          <label className={labelClass} htmlFor="status">Статус</label>
          <select id="status" name="status" defaultValue={vehicle?.status ?? "available"} className={inputClass} required>
            <option value="available">Налична</option>
            <option value="reserved">Резервирана</option>
            <option value="sold">Продадена</option>
          </select>
        </div>
      </section>

      <div>
        <label className={labelClass} htmlFor="description">Описание</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={vehicle?.description}
          className={inputClass}
          placeholder="Кратко, продаващо описание на автомобила..."
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="highlights">Акценти (по един на ред)</label>
          <textarea
            id="highlights"
            name="highlights"
            rows={4}
            defaultValue={vehicle?.highlights.join("\n")}
            className={inputClass}
            placeholder={"Carbon Ceramic спирачки\nBowers & Wilkins аудио\nСервизна история"}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="images">Снимки — линкове, по един на ред</label>
          <textarea
            id="images"
            name="images"
            rows={4}
            defaultValue={vehicle?.images.join("\n")}
            className={inputClass}
            placeholder={"https://...\nhttps://..."}
            required
          />
          <p className="mt-2 text-xs text-muted">
            Първият линк е основната снимка на картичката. Качи снимките другаде (напр. в Supabase Storage) и постни тук техните линкове.
          </p>
        </div>
      </div>

      <label className="flex items-center gap-2.5 text-sm text-ivory-dim">
        <input type="checkbox" name="isFeatured" defaultChecked={vehicle?.isFeatured} className="h-4 w-4 accent-[#C9A463]" />
        Покажи в &quot;Избрана наличност&quot; на началната страница
      </label>

      <SubmitButton label={submitLabel} />
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className={inputClass}
        required={required}
      />
    </div>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Запазване..." : label}
    </Button>
  );
}
