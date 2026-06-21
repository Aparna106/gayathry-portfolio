import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  variant?: "hairline" | "gold" | "burgundy";
}

export function Divider({ className, variant = "hairline" }: DividerProps) {
  const variants = {
    hairline: "hairline",
    gold: "hairline-gold",
    burgundy: "h-px bg-burgundy/40",
  };

  return <hr className={cn("border-0", variants[variant], className)} aria-hidden="true" />;
}
