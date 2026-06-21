import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InventoryExplorer } from "@/components/inventory/InventoryExplorer";
import { getVehicles } from "@/lib/vehicles-store";

export const metadata: Metadata = {
  title: "Автомобили в наличност",
  description: "Разгледайте пълната наличност на Кралев Ауто — филтрирайте по марка, цена, година и още.",
};
export const dynamic = "force-dynamic";

export default async function InventoryPage() {
  const vehicles = await getVehicles();

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 md:pt-40">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Наличност</p>
            <h1 className="font-display text-3xl text-ivory md:text-4xl">Всички автомобили</h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {vehicles.length} автомобила в нашата дигитална витрина. Използвайте филтрите, за да стесните търсенето си.
            </p>
          </div>

          <div className="mt-12">
            <InventoryExplorer vehicles={vehicles} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
