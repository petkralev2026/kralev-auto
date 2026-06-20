import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-wide transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm rounded",
  lg: "px-7 py-3.5 text-sm rounded",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-gold-gradient text-charcoal-950 hover:brightness-110 active:brightness-95 shadow-[0_8px_24px_-8px_rgba(201,164,99,0.55)]",
  secondary:
    "border border-gold/50 text-ivory hover:border-gold hover:bg-gold/5",
  ghost: "text-ivory hover:text-gold underline-offset-4 hover:underline px-0",
};

interface ButtonOwnProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonOwnProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...props} />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  ...props
}: ButtonOwnProps &
  React.ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...props} />
  );
}
