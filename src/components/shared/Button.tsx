import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "text";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  children: ReactNode;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center bg-burgundy px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:bg-[#4a1825] rounded-sm",
  secondary:
    "inline-flex items-center justify-center border border-gold/60 bg-transparent px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-all duration-300 hover:bg-gold/10 rounded-sm",
  text: "editorial-link font-sans text-xs font-semibold uppercase tracking-[0.14em]",
};

export function Button({
  variant = "primary",
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
