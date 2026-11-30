import { Link } from "react-router";

import { cn } from "@/lib/utils";

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className }: BrandLogoProps) {
  return (
    <Link
      to="/"
      aria-label="SELINGKAR home"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-xl text-sm font-bold",
          inverted
            ? "bg-primary-foreground text-primary"
            : "bg-primary text-primary-foreground",
        )}
      >
        S
      </span>
      <span
        className={cn(
          "text-base font-bold tracking-[0.18em]",
          inverted ? "text-primary-foreground" : "text-foreground",
        )}
      >
        SELINGKAR
      </span>
    </Link>
  );
}
