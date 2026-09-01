import { useState } from "react";
import { SHOWCASE } from "@/entities/launcher";
import { cn } from "@/shared/lib";
import { Container, Section, SectionHeading } from "@/shared/ui";
import styles from "./Showcase.module.css";

export function Showcase() {
  const [activeId, setActiveId] = useState(SHOWCASE[0].id);
  const active = SHOWCASE.find((item) => item.id === activeId) ?? SHOWCASE[0];
  const ActiveIcon = active.Icon;

  return (
    <Section id="showcase">
      <Container>
        <SectionHeading
          eyebrow="Скины и модели"
          title="Примеряй образ до входа в игру"
          subtitle="Встроенный просмотрщик показывает скины и модели Custom Player Models с вращением и зумом — прямо в лаунчере, без запуска игры."
        />

        <div className={styles.layout}>
          <div
            className={styles.preview}
            style={{
              ["--accent-showcase" as string]: active.accent,
            }}
          >
            <div className={styles.previewGlow} aria-hidden="true" />
            <div className={styles.previewIcon}>
              <ActiveIcon size={72} />
            </div>
            <div className={styles.previewCaption}>
              <span className={styles.previewTitle}>{active.title}</span>
              <span className={styles.previewSubtitle}>{active.subtitle}</span>
            </div>
            <div className={styles.controls} aria-hidden="true">
              {SHOWCASE.map((item) => (
                <span
                  key={item.id}
                  className={cn(
                    styles.controlDot,
                    item.id === activeId && styles.controlDotActive,
                  )}
                />
              ))}
            </div>
          </div>

          <ul className={styles.list}>
            {SHOWCASE.map((item) => {
              const ItemIcon = item.Icon;
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={cn(styles.item, isActive && styles.itemActive)}
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                  >
                    <span
                      className={styles.itemIcon}
                      style={{ color: item.accent }}
                    >
                      <ItemIcon size={22} />
                    </span>
                    <span className={styles.itemText}>
                      <span className={styles.itemTitle}>{item.title}</span>
                      <span className={styles.itemSubtitle}>
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
