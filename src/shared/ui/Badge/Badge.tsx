import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import styles from "./Badge.module.css";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  leftIcon?: ReactNode;
}

export function Badge({ children, className, leftIcon }: BadgeProps) {
  return (
    <span className={cn(styles.badge, className)}>
      {leftIcon && <span className={styles.icon}>{leftIcon}</span>}
      {children}
    </span>
  );
}
