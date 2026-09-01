import { CAPABILITIES, FeatureCard } from "@/entities/launcher";
import { cn } from "@/shared/lib";
import { Container, Section, SectionHeading } from "@/shared/ui";
import styles from "./Features.module.css";

export function Features() {
  return (
    <Section id="features">
      <Container>
        <SectionHeading
          eyebrow="Возможности"
          title="Всё, что нужно для игры"
          subtitle="Limacina объединяет серверные профили, одиночную игру и тонкую настройку запуска — от загрузки сборки с сервера до 3D-просмотра скинов."
        />

        <div className={styles.grid}>
          {CAPABILITIES.map((capability) => (
            <div
              key={capability.id}
              className={cn(capability.featured && styles.featuredCell)}
            >
              <FeatureCard capability={capability} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
