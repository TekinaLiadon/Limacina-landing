import { cn } from "@/shared/lib";
import { Card } from "@/shared/ui";
import type { Capability } from "../model/types";
import styles from "./FeatureCard.module.css";

export function FeatureCard({ capability }: { capability: Capability }) {
  const { title, description, Icon, featured } = capability;

  return (
    <Card
      interactive
      className={cn(styles.card, featured && styles.featured)}
    >
      <span className={styles.iconTile}>
        <Icon size={24} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </Card>
  );
}
