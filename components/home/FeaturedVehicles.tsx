import { getVehicles } from "@/lib/vehicles-store";
import { VehicleCard } from "@/components/inventory/VehicleCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export async function FeaturedVehicles() {
  const vehicles = await getVehicles();
  const featured = vehicles.filter((v) => v.isFeatured).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Избрана наличност"
            title="Автомобили, които заслужават внимание"
            description="Малка, внимателно подбрана селекция — всеки автомобил преминава през пълна проверка преди да влезе в нашата витрина."
          />
          <ButtonLink href="/inventory" variant="secondary" className="shrink-0">
            Виж всички автомобили
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((vehicle, i) => (
            <Reveal key={vehicle.id} delay={i * 90}>
              <VehicleCard vehicle={vehicle} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
