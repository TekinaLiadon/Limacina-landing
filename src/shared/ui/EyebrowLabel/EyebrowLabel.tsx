import { cn } from "@/shared/lib";
import styles from "./EyebrowLabel.module.css";

interface EyebrowLabelProps {
  children: string;
  className?: string;
  flanked?: boolean;
}

export function EyebrowLabel({
  children,
  className,
  flanked = false,
}: EyebrowLabelProps) {
  return (
    <div className={cn(styles.wrap, flanked && styles.flanked, className)}>
      {flanked && <span className={styles.line} aria-hidden="true" />}
      <span className={styles.label}>{children}</span>
      {flanked && <span className={styles.line} aria-hidden="true" />}
    </div>
  );
}
