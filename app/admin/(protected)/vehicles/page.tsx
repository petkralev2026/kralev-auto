import Link from "next/link";
import { Plus, Car } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { VehicleAdminRow } from "@/components/admin/VehicleAdminRow";
import { getVehicles } from "@/lib/vehicles-store";

export const metadata = { title: "Управление на автомобили" };
export const dynamic = "force-dynamic";

export default async function AdminVehiclesPage() {
  const vehicles = await getVehicles();

  return (
    <AdminShell
      active="vehicles"
      title="Автомобили в наличност"
      description={`${vehicles.length} автомобила в системата.`}
      headerAction={
        <Link
          href="/admin/vehicles/new"
          className="flex items-center gap-2 rounded bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-charcoal-950 hover:brightness-110"
        >
          <Plus size={16} /> Добави автомобил
        </Link>
      }
    >
      {vehicles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-charcoal-700 py-16 text-center">
          <Car size={28} className="text-gold" />
          <p className="mt-3 text-sm text-muted">Все още няма добавени автомобили.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {vehicles.map((vehicle) => (
            <VehicleAdminRow key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </AdminShell>
  );
}
