import { SITE } from "@/shared/config";
import { cn } from "@/shared/lib";
import {
  Badge,
  Button,
  Container,
  EyebrowLabel,
  IconApple,
  IconArrowRight,
  IconCube,
  IconLinux,
  IconServer,
  IconWindows,
} from "@/shared/ui";
import { DownloadButton } from "@/features/download-launcher";
import { LauncherPreview } from "./LauncherPreview";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <Container className={styles.inner}>
        <Badge
          className={styles.statusBadge}
          leftIcon={<span className={styles.pulse} aria-hidden="true" />}
        >
          Активная разработка · v{SITE.version}
        </Badge>

        <EyebrowLabel flanked>Лаунчер Minecraft нового поколения</EyebrowLabel>

        <h1 className={styles.title}>
          Играй в Minecraft
          <br />
          без компромиссов
        </h1>

        <p className={styles.subtitle}>{SITE.description}</p>

        <div className={styles.actions}>
          <DownloadButton size="lg" />
          <Button
            variant="ghost"
            size="lg"
            href="#features"
            rightIcon={<IconArrowRight size={18} />}
          >
            Смотреть возможности
          </Button>
        </div>

        <div className={styles.platforms}>
          <span className={styles.platformItem}>
            <IconWindows size={18} /> Windows
          </span>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.platformItem}>
            <IconLinux size={18} /> Linux
          </span>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.platformItem}>
            <IconApple size={18} /> macOS
            <span className={styles.soon}>скоро</span>
          </span>
        </div>

        <div className={styles.preview}>
          <div className={cn(styles.chip, styles.chipLeft)}>
            <IconServer size={18} />
            <span>Серверы Limacina</span>
          </div>
          <LauncherPreview />
          <div className={cn(styles.chip, styles.chipRight)}>
            <IconCube size={18} />
            <span>3D-просмотр скинов</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
