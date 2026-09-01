import type { ElementType, ReactNode } from "react";
import { cn } from "@/shared/lib";
import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
  as?: ElementType;
}

export function Container({
  children,
  className,
  size = "default",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag className={cn(styles.container, styles[size], className)}>
      {children}
    </Tag>
  );
}
