import { PLATFORMS } from "@/entities/platform";
import {
  PlatformCard,
  useDetectedPlatform,
} from "@/features/download-launcher";
import { Container, Section, SectionHeading } from "@/shared/ui";
import styles from "./Download.module.css";

export function Download() {
  const { os } = useDetectedPlatform();

  return (
    <Section id="download">
      <Container>
        <SectionHeading
          eyebrow="Скачать"
          title="Выбери свою платформу"
          subtitle="Бесплатно. Обновления загружаются автоматически — лаунчер обновляет себя сам при запуске."
        />

        <div className={styles.grid}>
          {PLATFORMS.map((platform) => (
            <PlatformCard
              key={platform.os}
              platform={platform}
              recommended={platform.os === os}
            />
          ))}
        </div>

        <p className={styles.note}>
          Скачивая лаунчер, вы соглашаетесь с условиями использования. Требуется
          лицензионная учётная запись Minecraft.
        </p>
      </Container>
    </Section>
  );
}
