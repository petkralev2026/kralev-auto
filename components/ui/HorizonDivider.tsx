"use client";

import { cn } from "@/lib/utils";
import { useInView } from "@/lib/hooks/use-in-view";

/**
 * The page's signature element: a thin gold line that draws itself across
 * the viewport on scroll, like a horizon — used between major sections
 * instead of plain whitespace. Keep this rare; it loses its weight if
 * overused.
 */
export function HorizonDivider({ className }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div className={cn("container-page", className)}>
      <div ref={ref} className={cn("horizon-divider", inView && "in-view")} />
    </div>
  );
}
