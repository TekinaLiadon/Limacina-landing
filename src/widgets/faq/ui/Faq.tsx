import { useState } from "react";
import { FAQ } from "@/entities/launcher";
import { cn } from "@/shared/lib";
import {
  Container,
  IconChevronDown,
  Section,
  SectionHeading,
} from "@/shared/ui";
import styles from "./Faq.module.css";

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ[0]?.id ?? null);

  return (
    <Section id="faq">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Вопросы"
          title="Частые вопросы"
          subtitle="Не нашли ответ? Загляните в наш Discord — мы всегда на связи."
        />

        <div className={styles.list}>
          {FAQ.map((item) => {
            const isOpen = item.id === openId;
            return (
              <div
                key={item.id}
                className={cn(styles.item, isOpen && styles.itemOpen)}
              >
                <button
                  type="button"
                  id={`faq-trigger-${item.id}`}
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className={styles.question}>{item.question}</span>
                  <span className={styles.chevron}>
                    <IconChevronDown size={20} />
                  </span>
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  className={styles.panel}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  hidden={!isOpen}
                >
                  <p className={styles.answer}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
