import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import styles from "./Section.module.css";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  compact?: boolean;
}

export function Section({ children, id, className, compact }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(styles.section, compact && styles.compact, className)}
    >
      {children}
    </section>
  );
}
