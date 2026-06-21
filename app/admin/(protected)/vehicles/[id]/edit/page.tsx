import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { VehicleForm } from "@/components/admin/VehicleForm";
import { updateVehicleAction } from "@/app/actions/vehicles";
import { getVehicleById } from "@/lib/vehicles-store";

export const metadata = { title: "Редактирай автомобил" };
export const dynamic = "force-dynamic";

export default async function EditVehiclePage({ params }: { params: { id: string } }) {
  const vehicle = await getVehicleById(params.id);
  if (!vehicle) notFound();

  const boundAction = updateVehicleAction.bind(null, vehicle.id);

  return (
    <AdminShell active="vehicles" title={`Редактирай: ${vehicle.make} ${vehicle.model}`}>
      <VehicleForm action={boundAction} vehicle={vehicle} submitLabel="Запази промените" />
    </AdminShell>
  );
}
