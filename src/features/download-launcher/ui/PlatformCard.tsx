import { cn } from "@/shared/lib";
import { Badge, Button, Card, IconDownload } from "@/shared/ui";
import { PlatformIcon, type PlatformInfo } from "@/entities/platform";
import styles from "./PlatformCard.module.css";

interface PlatformCardProps {
  platform: PlatformInfo;
  recommended?: boolean;
}

export function PlatformCard({ platform, recommended }: PlatformCardProps) {
  const isAvailable = platform.status === "available";

  return (
    <Card
      variant={recommended ? "float" : "glass"}
      interactive={isAvailable}
      className={cn(styles.card, recommended && styles.recommended)}
    >
      {recommended && (
        <Badge className={styles.recommendedBadge}>Ваша система</Badge>
      )}

      <span className={styles.icon}>
        <PlatformIcon os={platform.os} size={32} />
      </span>

      <div className={styles.meta}>
        <h3 className={styles.name}>{platform.name}</h3>
        <p className={styles.requirement}>{platform.requirement}</p>
      </div>

      <div className={styles.fileRow}>
        <span className={styles.fileLabel}>{platform.fileLabel}</span>
        <span className={styles.size}>{platform.size}</span>
      </div>

      {isAvailable ? (
        <Button
          variant={recommended ? "primary" : "ghost"}
          fullWidth
          href={platform.downloadUrl}
          download
          leftIcon={<IconDownload size={18} />}
        >
          Скачать
        </Button>
      ) : (
        <Button variant="outline" fullWidth disabled>
          Скоро
        </Button>
      )}
    </Card>
  );
}
