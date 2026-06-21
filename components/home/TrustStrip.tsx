import { siteConfig } from "@/lib/site-config";
import { StatNumber } from "@/components/ui/StatNumber";

export function TrustStrip() {
  return (
    <section className="border-b border-charcoal-800 bg-charcoal-900/40">
      <div className="container-page grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:gap-y-0">
        {siteConfig.stats.map((stat) => (
          <StatNumber key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
        ))}
      </div>
    </section>
  );
}
