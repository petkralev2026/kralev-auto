"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/hooks/use-in-view";
import { tabularNums, formatNumber } from "@/lib/utils";

/**
 * Renders a stat as an odometer-style readout: digits count up once the
 * element scrolls into view. Reinforces the automotive instrument-cluster
 * motif used throughout the spec/data treatments on the site.
 */
export function StatNumber({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 1100;
    const start = performance.now();

    let frame: number;
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center md:text-left">
      <p className={`font-display text-3xl text-ivory md:text-4xl ${tabularNums}`}>
        {formatNumber(display)}
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-widest2 text-muted">{label}</p>
    </div>
  );
}
