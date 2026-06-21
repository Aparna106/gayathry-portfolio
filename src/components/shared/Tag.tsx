import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Tag({ children, active, onClick, className }: TagProps) {
  const Component = onClick ? "button" : "span";

  return (
    <Component
      onClick={onClick}
      className={cn(
        "inline-block border px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300",
        active
          ? "border-gold bg-gold/10 text-gold"
          : "border-forest/40 bg-forest/10 text-champagne/80 hover:border-gold/50 hover:text-gold",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </Component>
  );
}
