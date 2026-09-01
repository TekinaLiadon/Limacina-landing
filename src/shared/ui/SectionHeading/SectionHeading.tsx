import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import { EyebrowLabel } from "../EyebrowLabel";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn(styles.wrap, styles[align], className)}>
      {eyebrow && <EyebrowLabel flanked={align === "center"}>{eyebrow}</EyebrowLabel>}
      <Heading className={styles.title}>{title}</Heading>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
