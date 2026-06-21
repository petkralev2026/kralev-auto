import { AdminShell } from "@/components/admin/AdminShell";
import { VehicleForm } from "@/components/admin/VehicleForm";
import { createVehicleAction } from "@/app/actions/vehicles";

export const metadata = { title: "Добави автомобил" };

export default function NewVehiclePage() {
  return (
    <AdminShell active="vehicles" title="Добави автомобил" description="Попълни детайлите по-долу — всички полета са нужни, освен акцентите.">
      <VehicleForm action={createVehicleAction} submitLabel="Добави автомобил" />
    </AdminShell>
  );
}
