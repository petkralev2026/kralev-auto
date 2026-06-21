import type { MetadataRoute } from "next";
import { getVehicles } from "@/lib/vehicles-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://kralevauto.bg";
  const vehicles = await getVehicles();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/inventory`, changeFrequency: "daily", priority: 0.9 },
  ];

  const vehicleRoutes: MetadataRoute.Sitemap = vehicles.map((v) => ({
    url: `${base}/inventory/${v.id}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...vehicleRoutes];
}
