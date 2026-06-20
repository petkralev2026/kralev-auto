import { cn } from "@/lib/utils";

type Tone = "gold" | "neutral" | "success" | "danger";

const tones: Record<Tone, string> = {
  gold: "bg-gold/10 text-gold border-gold/30",
  neutral: "bg-charcoal-800 text-muted border-charcoal-700",
  success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  danger: "bg-red-500/10 text-red-400 border-red-500/30",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
