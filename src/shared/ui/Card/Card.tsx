import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import styles from "./Card.module.css";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "glass" | "float";
  interactive?: boolean;
}

export function Card({
  children,
  className,
  variant = "glass",
  interactive = false,
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        styles[variant],
        interactive && styles.interactive,
        className,
      )}
    >
      {children}
    </div>
  );
}
