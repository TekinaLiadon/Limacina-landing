import { LINKS } from "@/shared/config";
import { Button, Container, IconDiscord } from "@/shared/ui";
import { DownloadButton } from "@/features/download-launcher";
import styles from "./CtaBand.module.css";

export function CtaBand() {
  return (
    <Container>
      <div className={styles.band}>
        <div className={styles.glow} aria-hidden="true" />
        <h2 className={styles.title}>Готовы начать играть?</h2>
        <p className={styles.subtitle}>
          Установите Limacina за пару минут и присоединяйтесь к сообществу
          игроков и разработчиков.
        </p>
        <div className={styles.actions}>
          <DownloadButton size="lg" />
          <Button
            variant="ghost"
            size="lg"
            href={LINKS.discord}
            target="_blank"
            rel="noreferrer"
            leftIcon={<IconDiscord size={18} />}
          >
            Присоединиться к Discord
          </Button>
        </div>
      </div>
    </Container>
  );
}
