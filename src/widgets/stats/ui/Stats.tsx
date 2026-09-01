import { STATS } from "@/entities/launcher";
import { Container } from "@/shared/ui";
import styles from "./Stats.module.css";

export function Stats() {
  return (
    <Container>
      <div className={styles.strip}>
        {STATS.map((stat) => (
          <div key={stat.id} className={styles.item}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </Container>
  );
}
