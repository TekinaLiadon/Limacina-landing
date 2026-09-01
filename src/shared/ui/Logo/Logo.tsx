import { cn } from "@/shared/lib";
import { SITE } from "@/shared/config";
import { LogoMark } from "../icons";
import styles from "./Logo.module.css";

export function Logo({
  className,
  href = "#top",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <a href={href} className={cn(styles.logo, className)} aria-label={SITE.name}>
      <span className={styles.mark}>
        <LogoMark size={26} />
      </span>
      <span className={styles.word}>{SITE.name}</span>
    </a>
  );
}
